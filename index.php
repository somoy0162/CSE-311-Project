<?php
/**
 * GarmentTrack Database Manager — Front Controller
 */

declare(strict_types=1);

require_once __DIR__ . '/config/db.php';
require_once __DIR__ . '/includes/schema.php';
require_once __DIR__ . '/includes/helpers.php';
require_once __DIR__ . '/includes/repository.php';
require_once __DIR__ . '/includes/sql_importer.php';

ensureSession();

$schema = getGarmentTrackSchema();
$dbConfig = getDbConfig();
$counts = [];
$pdo = null;
$dbConnected = false;
$connectionError = '';

// Handle SQL import/reset before connecting to the target database
if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['form_action'] ?? '') === 'import_sql') {
    if (!verifyCsrfToken($_POST['csrf_token'] ?? null)) {
        setFlash('error', 'Invalid security token. Please try again.');
        header('Location: ' . buildUrl(['page' => 'setup']));
        exit;
    }

    try {
        $serverPdo = getServerConnection();
        $res = importGarmentTrackSql($serverPdo, __DIR__ . '/garmenttrack.sql');
        setFlash('success', "Database imported successfully from garmenttrack.sql ({$res['executed']} SQL statements executed).");
        header('Location: ' . buildUrl());
        exit;
    } catch (Throwable $e) {
        setFlash('error', 'Import failed: ' . $e->getMessage());
        header('Location: ' . buildUrl(['page' => 'setup']));
        exit;
    }
}

// Connect to the garmenttrack database
try {
    $pdo = getDbConnection();
    $dbConnected = true;
} catch (PDOException $e) {
    $dbConnected = false;
    $connectionError = $e->getMessage();
}

$activePage = 'dashboard';
$activeTable = '';
$pageTitle = 'Dashboard';
$pageDescription = 'Real-time overview of garment orders, production lines, QC, and shipments.';
$contentHtml = '';

if (!$dbConnected || (($_GET['page'] ?? '') === 'setup')) {
    $activePage = 'setup';
    $pageTitle = 'Database Setup & SQL Import';
    $pageDescription = 'Configure MySQL connection or initialize garmenttrack.sql.';
    if ($dbConnected) {
        $counts = getEntityCounts($pdo, $schema);
    }

    ob_start();
    require __DIR__ . '/views/setup.php';
    $contentHtml = ob_get_clean();
} else {
    $counts = getEntityCounts($pdo, $schema);
    $requestedTable = (string) ($_POST['table'] ?? $_GET['table'] ?? '');

    if ($requestedTable !== '') {
        if (!isset($schema[$requestedTable])) {
            setFlash('error', 'Unknown table or view requested.');
            header('Location: ' . buildUrl());
            exit;
        }

        $tableKey = $requestedTable;
        $entityMeta = $schema[$tableKey];
        $isBaseTable = ($entityMeta['kind'] ?? 'table') === 'table';
        $activePage = 'table';
        $activeTable = $tableKey;
        $pageTitle = $entityMeta['label'];
        $pageDescription = $entityMeta['description'];

        $formValues = null;
        $formErrors = [];
        $dbError = '';
        $renderFormMode = null;
        $editRecordId = null;

        // Handle POST CRUD operations
        if ($_SERVER['REQUEST_METHOD'] === 'POST') {
            if (!verifyCsrfToken($_POST['csrf_token'] ?? null)) {
                setFlash('error', 'Invalid security token. Please refresh and try again.');
                header('Location: ' . buildUrl(['table' => $tableKey]));
                exit;
            }

            if (!$isBaseTable) {
                setFlash('error', 'SQL views are read-only and cannot be modified.');
                header('Location: ' . buildUrl(['table' => $tableKey]));
                exit;
            }

            $formAction = (string) ($_POST['form_action'] ?? '');

            if ($formAction === 'delete') {
                $id = $_POST['id'] ?? '';
                try {
                    $deleted = deleteRecord($pdo, $tableKey, $entityMeta, $id);
                    if ($deleted > 0) {
                        setFlash('success', "{$entityMeta['singular']} #{$id} deleted successfully.");
                    } else {
                        setFlash('error', "{$entityMeta['singular']} #{$id} was not found.");
                    }
                } catch (PDOException $e) {
                    setFlash('error', translateDbException($e, $tableKey));
                }
                header('Location: ' . buildUrl(['table' => $tableKey]));
                exit;
            }

            if ($formAction === 'insert' || $formAction === 'update') {
                $validation = validateAndNormalizePayload($tableKey, $entityMeta, $_POST);
                $formErrors = $validation['errors'];
                $formValues = $_POST;

                if ($formAction === 'update') {
                    $editRecordId = $_POST['id'] ?? '';
                }

                if (empty($formErrors)) {
                    try {
                        if ($formAction === 'insert') {
                            $newId = insertRecord($pdo, $tableKey, $validation['data']);
                            setFlash('success', "New {$entityMeta['singular']} (#{$newId}) inserted successfully.");
                        } else {
                            updateRecord($pdo, $tableKey, $entityMeta, $editRecordId, $validation['data']);
                            setFlash('success', "{$entityMeta['singular']} #{$editRecordId} updated successfully.");
                        }
                        header('Location: ' . buildUrl(['table' => $tableKey]));
                        exit;
                    } catch (PDOException $e) {
                        $dbError = translateDbException($e, $tableKey);
                    }
                }

                $renderFormMode = $formAction === 'update' ? 'edit' : 'add';
            }
        }

        // Determine GET view if not already rendering a form with POST validation errors
        if ($renderFormMode === null) {
            $action = (string) ($_GET['action'] ?? 'list');
            if ($action === 'add') {
                if (!$isBaseTable) {
                    setFlash('error', 'Cannot insert into a read-only SQL view.');
                    header('Location: ' . buildUrl(['table' => $tableKey]));
                    exit;
                }
                $renderFormMode = 'add';
                $formValues = [];
            } elseif ($action === 'edit') {
                if (!$isBaseTable) {
                    setFlash('error', 'Cannot edit a read-only SQL view.');
                    header('Location: ' . buildUrl(['table' => $tableKey]));
                    exit;
                }
                $editRecordId = $_GET['id'] ?? '';
                $existing = fetchRowById($pdo, $tableKey, $entityMeta, $editRecordId);
                if ($existing === null) {
                    setFlash('error', "{$entityMeta['singular']} #{$editRecordId} not found.");
                    header('Location: ' . buildUrl(['table' => $tableKey]));
                    exit;
                }
                $renderFormMode = 'edit';
                $formValues = $existing;
            }
        }

        if ($renderFormMode !== null) {
            $mode = $renderFormMode;
            $recordId = $editRecordId;
            $values = $formValues ?? [];
            $errors = $formErrors;
            $fkOptions = fetchForeignOptions($pdo, $entityMeta);
            $pageTitle = ($mode === 'edit' ? 'Edit ' : 'Add ') . $entityMeta['singular'];

            ob_start();
            require __DIR__ . '/views/form.php';
            $contentHtml = ob_get_clean();
        } else {
            $search = (string) ($_GET['q'] ?? '');
            $sortCol = (string) ($_GET['sort'] ?? '');
            $sortDir = (string) ($_GET['dir'] ?? '');
            $page = max(1, (int) ($_GET['p'] ?? 1));
            $result = fetchEntityRows($pdo, $tableKey, $entityMeta, $search, $sortCol, $sortDir, $page, 15);

            ob_start();
            require __DIR__ . '/views/table.php';
            $contentHtml = ob_get_clean();
        }
    } else {
        $dashboard = fetchDashboardData($pdo);
        ob_start();
        require __DIR__ . '/views/dashboard.php';
        $contentHtml = ob_get_clean();
    }
}

$flash = consumeFlash();
require __DIR__ . '/views/layout.php';

