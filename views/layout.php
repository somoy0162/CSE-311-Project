<?php
/**
 * Shared Tailwind CSS layout shell with sidebar navigation, top header, and flash alerts.
 *
 * Expected variables:
 *   $schema, $counts, $activePage, $activeTable, $pageTitle, $pageDescription,
 *   $dbConnected, $flash, $contentHtml
 */
?>
<!DOCTYPE html>
<html lang="en" class="h-full bg-slate-50">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= e($pageTitle) ?> — GarmentTrack DB Manager</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="assets/style.css">
</head>
<body class="h-full text-slate-800 antialiased">
<div class="min-h-full flex">
    <!-- Mobile sidebar backdrop -->
    <div id="sidebarBackdrop" class="fixed inset-0 bg-slate-900/50 z-30 hidden lg:hidden" onclick="toggleSidebar(false)"></div>

    <!-- Sidebar -->
    <aside id="sidebar" class="fixed inset-y-0 left-0 z-40 w-72 bg-slate-900 text-slate-200 flex flex-col transform -translate-x-full transition-transform duration-200 lg:translate-x-0 lg:static lg:inset-auto">
        <!-- Brand -->
        <div class="h-16 px-5 flex items-center justify-between border-b border-slate-800 shrink-0">
            <a href="<?= e(buildUrl()) ?>" class="flex items-center gap-3">
                <div class="h-9 w-9 rounded-lg bg-indigo-500 flex items-center justify-center text-white font-bold shadow-sm">
                    GT
                </div>
                <div>
                    <div class="text-sm font-bold text-white tracking-tight">GarmentTrack</div>
                    <div class="text-[11px] text-slate-400">MySQL Database Manager</div>
                </div>
            </a>
            <button type="button" class="lg:hidden text-slate-400 hover:text-white p-1" onclick="toggleSidebar(false)" aria-label="Close sidebar">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                </svg>
            </button>
        </div>

        <!-- Navigation -->
        <nav class="flex-1 overflow-y-auto px-3 py-4 space-y-5">
            <div>
                <a href="<?= e(buildUrl()) ?>"
                   class="flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors <?= $activePage === 'dashboard' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white' ?>">
                    <span class="flex items-center gap-2.5">
                        <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
                        </svg>
                        Dashboard
                    </span>
                </a>
            </div>

            <?php
            $groups = [];
            foreach ($schema as $key => $meta) {
                $groups[$meta['group']][$key] = $meta;
            }
            ?>

            <?php foreach ($groups as $groupName => $items): ?>
                <div>
                    <div class="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        <?= e($groupName) ?>
                    </div>
                    <div class="space-y-0.5">
                        <?php foreach ($items as $key => $meta): ?>
                            <?php
                            $isActive = ($activePage === 'table' && $activeTable === $key);
                            $count = $counts[$key] ?? null;
                            ?>
                            <a href="<?= e(buildUrl(['table' => $key])) ?>"
                               class="flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors <?= $isActive ? 'bg-indigo-600 text-white font-medium' : 'text-slate-300 hover:bg-slate-800 hover:text-white' ?>">
                                <span class="truncate flex items-center gap-2">
                                    <?php if (($meta['kind'] ?? 'table') === 'view'): ?>
                                        <svg class="w-3.5 h-3.5 shrink-0 opacity-75" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                                        </svg>
                                    <?php else: ?>
                                        <svg class="w-3.5 h-3.5 shrink-0 opacity-75" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"/>
                                        </svg>
                                    <?php endif; ?>
                                    <span class="truncate"><?= e($meta['label']) ?></span>
                                </span>
                                <?php if ($count !== null): ?>
                                    <span class="ml-2 px-1.5 py-0.5 text-[11px] rounded-md tabular-nums <?= $isActive ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400' ?>">
                                        <?= e($count) ?>
                                    </span>
                                <?php endif; ?>
                            </a>
                        <?php endforeach; ?>
                    </div>
                </div>
            <?php endforeach; ?>

            <div class="pt-2 border-t border-slate-800">
                <a href="<?= e(buildUrl(['page' => 'setup'])) ?>"
                   class="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors <?= $activePage === 'setup' ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white' ?>">
                    <svg class="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"/>
                    </svg>
                    DB Setup &amp; Import
                </a>
            </div>
        </nav>

        <div class="px-4 py-3 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
            <span>MySQL / PHP PDO</span>
            <?php if ($dbConnected): ?>
                <span class="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
                    <span class="h-2 w-2 rounded-full bg-emerald-400"></span>
                    Connected
                </span>
            <?php else: ?>
                <span class="inline-flex items-center gap-1.5 text-rose-400 font-medium">
                    <span class="h-2 w-2 rounded-full bg-rose-400"></span>
                    Disconnected
                </span>
            <?php endif; ?>
        </div>
    </aside>

    <!-- Main area -->
    <div class="flex-1 flex flex-col min-w-0">
        <!-- Top Header -->
        <header class="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-20">
            <div class="flex items-center gap-3 min-w-0">
                <button type="button" class="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100" onclick="toggleSidebar(true)" aria-label="Open sidebar">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
                    </svg>
                </button>
                <div class="min-w-0">
                    <h1 class="text-lg font-semibold text-slate-900 truncate"><?= e($pageTitle) ?></h1>
                    <?php if (!empty($pageDescription)): ?>
                        <p class="text-xs text-slate-500 truncate hidden sm:block"><?= e($pageDescription) ?></p>
                    <?php endif; ?>
                </div>
            </div>

            <div class="flex items-center gap-2 shrink-0">
                <?php if ($dbConnected && $activePage === 'table' && $activeTable !== '' && ($schema[$activeTable]['kind'] ?? '') === 'table'): ?>
                    <a href="<?= e(buildUrl(['table' => $activeTable, 'action' => 'add'])) ?>"
                       class="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 transition-colors">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
                        </svg>
                        Add <?= e($schema[$activeTable]['singular']) ?>
                    </a>
                <?php endif; ?>
            </div>
        </header>

        <!-- Page Content -->
        <main class="flex-1 p-4 sm:p-6 max-w-[1440px] w-full mx-auto space-y-5">
            <?php if (!empty($flash)): ?>
                <?php
                $isError = ($flash['type'] ?? '') === 'error';
                $alertClasses = $isError
                    ? 'bg-rose-50 border-rose-200 text-rose-800'
                    : 'bg-emerald-50 border-emerald-200 text-emerald-800';
                ?>
                <div class="rounded-xl border px-4 py-3 text-sm flex items-start justify-between gap-3 <?= $alertClasses ?>">
                    <div class="flex items-center gap-2.5">
                        <?php if ($isError): ?>
                            <svg class="w-5 h-5 text-rose-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                            </svg>
                        <?php else: ?>
                            <svg class="w-5 h-5 text-emerald-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                            </svg>
                        <?php endif; ?>
                        <span><?= e($flash['message']) ?></span>
                    </div>
                    <button type="button" onclick="this.parentElement.remove()" class="text-current opacity-60 hover:opacity-100">&times;</button>
                </div>
            <?php endif; ?>

            <?= $contentHtml ?>
        </main>
    </div>
</div>

<script>
function toggleSidebar(open) {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebarBackdrop');
    if (open) {
        sidebar.classList.remove('-translate-x-full');
        backdrop.classList.remove('hidden');
    } else {
        sidebar.classList.add('-translate-x-full');
        backdrop.classList.add('hidden');
    }
}
</script>
</body>
</html>

