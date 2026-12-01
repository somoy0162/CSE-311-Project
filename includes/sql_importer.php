<?php
/**
 * Parses and executes garmenttrack.sql using PDO, including DELIMITER $$ trigger blocks.
 */

declare(strict_types=1);

function importGarmentTrackSql(PDO $serverPdo, string $sqlFilePath): array
{
    if (!is_file($sqlFilePath)) {
        throw new RuntimeException('SQL file not found at: ' . $sqlFilePath);
    }

    $content = file_get_contents($sqlFilePath);
    if ($content === false) {
        throw new RuntimeException('Failed to read SQL file: ' . $sqlFilePath);
    }

    $statements = splitSqlStatementsWithDelimiters($content);
    $executed = 0;

    foreach ($statements as $stmt) {
        $trimmed = trim($stmt);
        if ($trimmed === '') {
            continue;
        }
        $serverPdo->exec($trimmed);
        $executed++;
    }

    return [
        'executed' => $executed,
    ];
}

function splitSqlStatementsWithDelimiters(string $sql): array
{
    $sql = str_replace(["\r\n", "\r"], "\n", $sql);
    $lines = explode("\n", $sql);

    $delimiter = ';';
    $buffer = '';
    $statements = [];

    foreach ($lines as $line) {
        $trimmed = trim($line);

        // Skip empty lines when buffer is empty, or single-line SQL comments
        if ($trimmed === '' && trim($buffer) === '') {
            continue;
        }
        if (str_starts_with($trimmed, '--') || str_starts_with($trimmed, '#')) {
            continue;
        }

        // Handle DELIMITER directives (e.g. "DELIMITER $$" or "DELIMITER ;")
        if (preg_match('/^DELIMITER\s+(\S+)$/i', $trimmed, $matches)) {
            if (trim($buffer) !== '') {
                $statements[] = trim($buffer);
                $buffer = '';
            }
            $delimiter = $matches[1];
            continue;
        }

        $buffer .= ($buffer === '' ? '' : "\n") . $line;

        // Check if current buffer ends with active delimiter outside quotes
        $extracted = extractCompleteStatements($buffer, $delimiter);
        foreach ($extracted['complete'] as $stmt) {
            $statements[] = $stmt;
        }
        $buffer = $extracted['remainder'];
    }

    if (trim($buffer) !== '') {
        $statements[] = trim($buffer);
    }

    return $statements;
}

function extractCompleteStatements(string $buffer, string $delimiter): array
{
    $complete = [];
    $len = strlen($buffer);
    $delimLen = strlen($delimiter);
    $inSingleQuote = false;
    $inDoubleQuote = false;
    $inBacktick = false;
    $start = 0;

    for ($i = 0; $i < $len; $i++) {
        $ch = $buffer[$i];

        if ($inSingleQuote) {
            if ($ch === '\\') {
                $i++;
                continue;
            }
            if ($ch === "'") {
                if ($i + 1 < $len && $buffer[$i + 1] === "'") {
                    $i++;
                    continue;
                }
                $inSingleQuote = false;
            }
            continue;
        }

        if ($inDoubleQuote) {
            if ($ch === '\\') {
                $i++;
                continue;
            }
            if ($ch === '"') {
                if ($i + 1 < $len && $buffer[$i + 1] === '"') {
                    $i++;
                    continue;
                }
                $inDoubleQuote = false;
            }
            continue;
        }

        if ($inBacktick) {
            if ($ch === '`') {
                $inBacktick = false;
            }
            continue;
        }

        if ($ch === "'") {
            $inSingleQuote = true;
            continue;
        }
        if ($ch === '"') {
            $inDoubleQuote = true;
            continue;
        }
        if ($ch === '`') {
            $inBacktick = true;
            continue;
        }

        if ($delimLen > 0 && substr($buffer, $i, $delimLen) === $delimiter) {
            $stmt = trim(substr($buffer, $start, $i - $start));
            if ($stmt !== '') {
                $complete[] = $stmt;
            }
            $i += $delimLen - 1;
            $start = $i + 1;
        }
    }

    $remainder = substr($buffer, $start);
    return [
        'complete'  => $complete,
        'remainder' => $remainder,
    ];
}

