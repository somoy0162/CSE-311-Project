<?php
/**
 * Shared view, formatting, CSRF, and flash message helpers.
 */

declare(strict_types=1);

function e(mixed $value): string
{
    return htmlspecialchars((string) ($value ?? ''), ENT_QUOTES, 'UTF-8');
}

function ensureSession(): void
{
    if (session_status() !== PHP_SESSION_ACTIVE) {
        session_start();
    }
}

function csrfToken(): string
{
    ensureSession();
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

function verifyCsrfToken(?string $token): bool
{
    ensureSession();
    if (empty($_SESSION['csrf_token']) || empty($token)) {
        return false;
    }
    return hash_equals($_SESSION['csrf_token'], $token);
}

function setFlash(string $type, string $message): void
{
    ensureSession();
    $_SESSION['flash'] = [
        'type'    => $type,
        'message' => $message,
    ];
}

function consumeFlash(): ?array
{
    ensureSession();
    if (!isset($_SESSION['flash'])) {
        return null;
    }
    $flash = $_SESSION['flash'];
    unset($_SESSION['flash']);
    return $flash;
}

function buildUrl(array $params = []): string
{
    $filtered = array_filter($params, static fn($v) => $v !== null && $v !== '');
    if (empty($filtered)) {
        return 'index.php';
    }
    return 'index.php?' . http_build_query($filtered);
}

function getBadgeClasses(string $value): string
{
    return match ($value) {
        'Shipped', 'Delivered', 'Packing' => 'bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-600/20',
        'In Production', 'In Transit', 'Sewing' => 'bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-600/20',
        'Partially Shipped', 'Finishing' => 'bg-violet-50 text-violet-700 ring-1 ring-inset ring-violet-600/20',
        'Pending', 'Scheduled', 'Minor' => 'bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-600/20',
        'Cutting', 'Sea' => 'bg-sky-50 text-sky-700 ring-1 ring-inset ring-sky-600/20',
        'Major' => 'bg-orange-50 text-orange-700 ring-1 ring-inset ring-orange-600/20',
        'Critical' => 'bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-600/20',
        'Air' => 'bg-indigo-50 text-indigo-700 ring-1 ring-inset ring-indigo-600/20',
        'Road' => 'bg-stone-100 text-stone-700 ring-1 ring-inset ring-stone-500/20',
        default => 'bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-500/20',
    };
}

function renderBadge(string $value): string
{
    $classes = getBadgeClasses($value);
    return '<span class="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ' . $classes . '">' . e($value) . '</span>';
}

function formatCellValue(array $row, string $colName, array $colMeta): string
{
    $raw = $row[$colName] ?? null;

    if ($raw === null || $raw === '') {
        return '<span class="text-slate-400 italic text-xs">—</span>';
    }

    $type = $colMeta['type'] ?? 'text';

    if ($type === 'pk') {
        return '<span class="font-mono text-xs font-semibold text-slate-500">#' . e($raw) . '</span>';
    }

    if ($type === 'fk') {
        $displayKey = '__fk_' . $colName;
        $label = $row[$displayKey] ?? ('#' . $raw);
        return '<div class="flex items-center gap-1.5">'
            . '<span class="font-medium text-slate-800">' . e($label) . '</span>'
            . '<span class="font-mono text-[11px] text-slate-400">#' . e($raw) . '</span>'
            . '</div>';
    }

    if (!empty($colMeta['badge'])) {
        return renderBadge((string) $raw);
    }

    if ($type === 'decimal') {
        return '<span class="font-mono tabular-nums text-slate-800">$' . number_format((float) $raw, 2) . '</span>';
    }

    if ($type === 'number') {
        return '<span class="font-mono tabular-nums text-slate-800">' . number_format((int) $raw) . '</span>';
    }

    if ($type === 'percent') {
        $pct = max(0.0, min(100.0, (float) $raw));
        $barColor = $pct >= 90 ? 'bg-emerald-500' : ($pct >= 50 ? 'bg-blue-500' : 'bg-amber-500');
        return '<div class="flex items-center gap-2 min-w-[110px]">'
            . '<div class="w-16 bg-slate-200 rounded-full h-2 overflow-hidden">'
            . '<div class="' . $barColor . ' h-2 rounded-full" style="width: ' . $pct . '%"></div>'
            . '</div>'
            . '<span class="font-mono text-xs font-semibold text-slate-700">' . number_format((float) $raw, 1) . '%</span>'
            . '</div>';
    }

    if ($type === 'percent_raw') {
        $val = (float) $raw;
        $cls = $val >= 7 ? 'text-rose-600 font-semibold' : ($val >= 5 ? 'text-amber-600 font-semibold' : 'text-emerald-700 font-medium');
        return '<span class="font-mono text-xs ' . $cls . '">' . number_format($val, 2) . '%</span>';
    }

    if ($type === 'days_left') {
        $days = (int) $raw;
        if ($days < 0) {
            return '<span class="inline-flex items-center rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700 ring-1 ring-inset ring-rose-600/20">' . abs($days) . 'd overdue</span>';
        }
        if ($days <= 14) {
            return '<span class="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 ring-1 ring-inset ring-amber-600/20">' . $days . 'd left</span>';
        }
        return '<span class="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">' . $days . 'd left</span>';
    }

    if ($type === 'date') {
        return '<span class="font-mono text-xs text-slate-700 whitespace-nowrap">' . e($raw) . '</span>';
    }

    if ($type === 'email') {
        return '<a href="mailto:' . e($raw) . '" class="text-indigo-600 hover:text-indigo-800 hover:underline">' . e($raw) . '</a>';
    }

    $str = (string) $raw;
    if (mb_strlen($str) > 65) {
        return '<span title="' . e($str) . '">' . e(mb_substr($str, 0, 62)) . '...</span>';
    }

    return e($str);
}

