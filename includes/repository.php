<?php
/**
 * Generic PDO repository for listing, searching, inserting, updating, and deleting
 * records across all GarmentTrack tables and querying SQL views.
 */

declare(strict_types=1);

function getEntityCounts(PDO $pdo, array $schema): array
{
    $counts = [];
    foreach ($schema as $key => $meta) {
        try {
            $stmt = $pdo->query('SELECT COUNT(*) FROM `' . $key . '`');
            $counts[$key] = (int) $stmt->fetchColumn();
        } catch (Throwable $e) {
            $counts[$key] = null;
        }
    }
    return $counts;
}

function fetchEntityRows(
    PDO $pdo,
    string $entityKey,
    array $entityMeta,
    string $search = '',
    string $sortCol = '',
    string $sortDir = '',
    int $page = 1,
    int $perPage = 15
): array {
    $columns = $entityMeta['columns'];
    $validCols = array_keys($columns);

    if ($sortCol === '' || !in_array($sortCol, $validCols, true)) {
        $sortCol = $entityMeta['default_sort'] ?? $validCols[0];
    }
    $sortDir = strtoupper($sortDir) === 'DESC' ? 'DESC' : (strtoupper($sortDir) === 'ASC' ? 'ASC' : ($entityMeta['default_dir'] ?? 'ASC'));

    $selectParts = ['base.*'];
    $joins = [];
    $searchParts = [];

    $aliasIdx = 1;
    foreach ($columns as $colName => $colMeta) {
        if (($colMeta['type'] ?? '') === 'fk' && !empty($colMeta['fk'])) {
            $fk = $colMeta['fk'];
            $alias = 'fk_' . $aliasIdx++;
            $joins[] = sprintf(
                'LEFT JOIN `%s` `%s` ON `%s`.`%s` = `base`.`%s`',
                $fk['table'],
                $alias,
                $alias,
                $fk['value_col'],
                $colName
            );
            $selectParts[] = sprintf('`%s`.`%s` AS `__fk_%s`', $alias, $fk['display_as'], $colName);
            $searchParts[] = sprintf('CAST(`%s`.`%s` AS CHAR)', $alias, $fk['display_as']);
        }
        $searchParts[] = sprintf('CAST(`base`.`%s` AS CHAR)', $colName);
    }

    $joinSql = implode("\n", $joins);
    $whereSql = '';
    $params = [];

    $trimmedSearch = trim($search);
    if ($trimmedSearch !== '') {
        $conditions = [];
        foreach ($searchParts as $idx => $expr) {
            $paramName = ':search_' . $idx;
            $conditions[] = $expr . ' LIKE ' . $paramName;
            $params[$paramName] = '%' . $trimmedSearch . '%';
        }
        $whereSql = 'WHERE (' . implode(' OR ', $conditions) . ')';
    }

    $countSql = sprintf(
        'SELECT COUNT(*) FROM `%s` `base` %s %s',
        $entityKey,
        $joinSql,
        $whereSql
    );
    $countStmt = $pdo->prepare($countSql);
    $countStmt->execute($params);
    $total = (int) $countStmt->fetchColumn();

    $totalPages = max(1, (int) ceil($total / $perPage));
    $page = max(1, min($page, $totalPages));
    $offset = ($page - 1) * $perPage;

    $dataSql = sprintf(
        'SELECT %s FROM `%s` `base` %s %s ORDER BY `base`.`%s` %s LIMIT %d OFFSET %d',
        implode(', ', $selectParts),
        $entityKey,
        $joinSql,
        $whereSql,
        $sortCol,
        $sortDir,
        $perPage,
        $offset
    );
    $dataStmt = $pdo->prepare($dataSql);
    $dataStmt->execute($params);
    $rows = $dataStmt->fetchAll();

    return [
        'rows'       => $rows,
        'total'      => $total,
        'page'       => $page,
        'perPage'    => $perPage,
        'totalPages' => $totalPages,
        'sortCol'    => $sortCol,
        'sortDir'    => $sortDir,
    ];
}

function fetchRowById(PDO $pdo, string $tableKey, array $tableMeta, int|string $id): ?array
{
    $pk = $tableMeta['pk'];
    $sql = sprintf('SELECT * FROM `%s` WHERE `%s` = :id LIMIT 1', $tableKey, $pk);
    $stmt = $pdo->prepare($sql);
    $stmt->execute([':id' => $id]);
    $row = $stmt->fetch();
    return $row === false ? null : $row;
}

function fetchForeignOptions(PDO $pdo, array $tableMeta): array
{
    $options = [];
    foreach ($tableMeta['columns'] as $colName => $colMeta) {
        if (($colMeta['type'] ?? '') !== 'fk' || empty($colMeta['fk'])) {
            continue;
        }
        $fk = $colMeta['fk'];
        $sql = sprintf(
            'SELECT `%s` AS id, %s AS label FROM `%s` ORDER BY %s',
            $fk['value_col'],
            $fk['label_sql'],
            $fk['table'],
            $fk['order_by'] ?? ($fk['value_col'] . ' ASC')
        );
        $options[$colName] = $pdo->query($sql)->fetchAll();
    }
    return $options;
}

function validateAndNormalizePayload(string $tableKey, array $tableMeta, array $input): array
{
    $data = [];
    $errors = [];

    foreach ($tableMeta['columns'] as $colName => $colMeta) {
        if (($colMeta['type'] ?? '') === 'pk' || !empty($colMeta['readonly'])) {
            continue;
        }

        $raw = isset($input[$colName]) ? trim((string) $input[$colName]) : '';
        $required = !empty($colMeta['required']);
        $type = $colMeta['type'] ?? 'text';
        $label = $colMeta['label'] ?? $colName;

        if ($raw === '') {
            if ($required) {
                $errors[$colName] = "{$label} is required.";
            } else {
                $data[$colName] = null;
            }
            continue;
        }

        if ($type === 'number' || $type === 'fk') {
            if (!is_numeric($raw) || (int) $raw != $raw) {
                $errors[$colName] = "{$label} must be a whole number.";
                continue;
            }
            $val = (int) $raw;
            if (isset($colMeta['min']) && $val < (int) $colMeta['min']) {
                $errors[$colName] = "{$label} must be at least {$colMeta['min']}.";
                continue;
            }
            $data[$colName] = $val;
        } elseif ($type === 'decimal') {
            if (!is_numeric($raw)) {
                $errors[$colName] = "{$label} must be a valid number.";
                continue;
            }
            $val = (float) $raw;
            if (isset($colMeta['min']) && $val < (float) $colMeta['min']) {
                $errors[$colName] = "{$label} must be at least {$colMeta['min']}.";
                continue;
            }
            $data[$colName] = number_format($val, 2, '.', '');
        } elseif ($type === 'enum') {
            $allowed = $colMeta['options'] ?? [];
            if (!in_array($raw, $allowed, true)) {
                $errors[$colName] = "{$label} has an invalid option.";
                continue;
            }
            $data[$colName] = $raw;
        } elseif ($type === 'email') {
            if (!filter_var($raw, FILTER_VALIDATE_EMAIL)) {
                $errors[$colName] = "{$label} must be a valid email address.";
                continue;
            }
            $data[$colName] = $raw;
        } elseif ($type === 'date') {
            $dt = DateTimeImmutable::createFromFormat('Y-m-d', $raw);
            if (!$dt || $dt->format('Y-m-d') !== $raw) {
                $errors[$colName] = "{$label} must be a valid date (YYYY-MM-DD).";
                continue;
            }
            $data[$colName] = $raw;
        } else {
            if (!empty($colMeta['maxlength']) && mb_strlen($raw) > (int) $colMeta['maxlength']) {
                $errors[$colName] = "{$label} cannot exceed {$colMeta['maxlength']} characters.";
                continue;
            }
            $data[$colName] = $raw;
        }
    }

    // Table-level business rule checks mirroring SQL CHECK constraints
    if (empty($errors)) {
        if ($tableKey === 'orders' && isset($data['order_date'], $data['shipment_date'])) {
            if ($data['shipment_date'] < $data['order_date']) {
                $errors['shipment_date'] = 'Shipment Date must be on or after Order Date.';
            }
        }
        if ($tableKey === 'line_assignment' && isset($data['start_date'], $data['end_date']) && $data['end_date'] !== null) {
            if ($data['end_date'] < $data['start_date']) {
                $errors['end_date'] = 'End Date must be on or after Start Date.';
            }
        }
        if ($tableKey === 'quality_check' && isset($data['inspected_qty'], $data['passed_qty'], $data['rejected_qty'])) {
            if (($data['passed_qty'] + $data['rejected_qty']) !== $data['inspected_qty']) {
                $errors['rejected_qty'] = 'Passed Qty + Rejected Qty must equal Inspected Qty.';
            }
        }
    }

    return ['data' => $data, 'errors' => $errors];
}

function insertRecord(PDO $pdo, string $tableKey, array $data): int|string
{
    $cols = array_keys($data);
    $placeholders = array_map(static fn($c) => ':' . $c, $cols);
    $sql = sprintf(
        'INSERT INTO `%s` (`%s`) VALUES (%s)',
        $tableKey,
        implode('`, `', $cols),
        implode(', ', $placeholders)
    );
    $stmt = $pdo->prepare($sql);
    $params = [];
    foreach ($data as $k => $v) {
        $params[':' . $k] = $v;
    }
    $stmt->execute($params);
    return $pdo->lastInsertId();
}

function updateRecord(PDO $pdo, string $tableKey, array $tableMeta, int|string $id, array $data): void
{
    $pk = $tableMeta['pk'];
    $sets = [];
    $params = [':pk_id' => $id];
    foreach ($data as $k => $v) {
        $sets[] = sprintf('`%s` = :%s', $k, $k);
        $params[':' . $k] = $v;
    }
    $sql = sprintf('UPDATE `%s` SET %s WHERE `%s` = :pk_id', $tableKey, implode(', ', $sets), $pk);
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
}

function deleteRecord(PDO $pdo, string $tableKey, array $tableMeta, int|string $id): int
{
    $pk = $tableMeta['pk'];
    $sql = sprintf('DELETE FROM `%s` WHERE `%s` = :pk_id', $tableKey, $pk);
    $stmt = $pdo->prepare($sql);
    $stmt->execute([':pk_id' => $id]);
    return $stmt->rowCount();
}

function translateDbException(PDOException $e, string $tableKey): string
{
    $driverCode = (int) ($e->errorInfo[1] ?? 0);
    $sqlState = (string) ($e->errorInfo[0] ?? $e->getCode());
    $msg = $e->getMessage();

    if ($driverCode === 1644 || $sqlState === '45000') {
        $clean = preg_replace('/^SQLSTATE\[45000\]:.*?:\s*\d+\s*/', '', $msg);
        return $clean ?: 'Operation blocked by a database trigger.';
    }

    if ($driverCode === 1451) {
        return "Cannot delete or modify this {$tableKey} record because other records depend on it (foreign key restriction). Delete or reassign child records first.";
    }

    if ($driverCode === 1452) {
        return 'Selected foreign key reference does not exist.';
    }

    if ($driverCode === 1062) {
        if (preg_match("/Duplicate entry '([^']+)' for key '([^']+)'/", $msg, $m)) {
            return "Duplicate value '{$m[1]}' violates unique constraint ({$m[2]}).";
        }
        return 'Duplicate entry violates a unique constraint.';
    }

    if ($driverCode === 3819 || $driverCode === 4025) {
        return 'Database check constraint failed. Please verify quantities and date ranges.';
    }

    return 'Database error: ' . $msg;
}

function fetchDashboardData(PDO $pdo): array
{
    $stats = [
        'total_buyers'    => (int) $pdo->query('SELECT COUNT(*) FROM buyer')->fetchColumn(),
        'total_orders'    => (int) $pdo->query('SELECT COUNT(*) FROM orders')->fetchColumn(),
        'active_lines'    => (int) $pdo->query('SELECT COUNT(*) FROM production_line')->fetchColumn(),
        'total_shipments' => (int) $pdo->query('SELECT COUNT(*) FROM shipment')->fetchColumn(),
        'total_pieces'    => (int) $pdo->query('SELECT COALESCE(SUM(total_quantity), 0) FROM orders')->fetchColumn(),
        'shipped_pieces'  => (int) $pdo->query('SELECT COALESCE(SUM(shipped_qty), 0) FROM shipment')->fetchColumn(),
    ];

    $orderProgress = $pdo->query('SELECT * FROM v_order_progress ORDER BY order_id ASC')->fetchAll();
    $ordersAtRisk = $pdo->query('SELECT * FROM v_orders_at_risk ORDER BY days_left ASC')->fetchAll();
    $linePerf = $pdo->query('SELECT * FROM v_line_performance ORDER BY line_id ASC')->fetchAll();

    $topDefects = $pdo->query(
        'SELECT dt.defect_name, dt.severity, SUM(qd.defect_count) AS total_defects
         FROM qc_defect qd
         JOIN defect_type dt ON dt.defect_type_id = qd.defect_type_id
         GROUP BY dt.defect_type_id, dt.defect_name, dt.severity
         ORDER BY total_defects DESC
         LIMIT 6'
    )->fetchAll();

    return [
        'stats'         => $stats,
        'orderProgress' => $orderProgress,
        'ordersAtRisk'  => $ordersAtRisk,
        'linePerf'      => $linePerf,
        'topDefects'    => $topDefects,
    ];
}

