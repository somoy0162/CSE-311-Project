<?php
/**
 * Database Setup & SQL Import view.
 * Allows initializing or resetting the `garmenttrack` database from garmenttrack.sql.
 *
 * Expected variables: $dbConfig, $dbConnected, $connectionError
 */
?>

<div class="max-w-3xl mx-auto space-y-5">
    <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <div>
                <h2 class="text-base font-semibold text-slate-900">Database Connection Status</h2>
                <p class="text-xs text-slate-500 mt-0.5">Configured in <code class="text-indigo-600">config/db.php</code></p>
            </div>
            <?php if ($dbConnected): ?>
                <span class="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                    <span class="h-2 w-2 rounded-full bg-emerald-500"></span> Connected
                </span>
            <?php else: ?>
                <span class="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700 ring-1 ring-inset ring-rose-600/20">
                    <span class="h-2 w-2 rounded-full bg-rose-500"></span> Not Connected
                </span>
            <?php endif; ?>
        </div>

        <div class="p-6 space-y-4 text-sm">
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div class="rounded-lg bg-slate-50 border border-slate-200 p-3">
                    <div class="text-[11px] uppercase tracking-wider text-slate-400">Host</div>
                    <div class="font-mono text-xs font-semibold text-slate-800 mt-0.5"><?= e($dbConfig['host']) ?></div>
                </div>
                <div class="rounded-lg bg-slate-50 border border-slate-200 p-3">
                    <div class="text-[11px] uppercase tracking-wider text-slate-400">Port</div>
                    <div class="font-mono text-xs font-semibold text-slate-800 mt-0.5"><?= e($dbConfig['port']) ?></div>
                </div>
                <div class="rounded-lg bg-slate-50 border border-slate-200 p-3">
                    <div class="text-[11px] uppercase tracking-wider text-slate-400">Database</div>
                    <div class="font-mono text-xs font-semibold text-slate-800 mt-0.5"><?= e($dbConfig['dbname']) ?></div>
                </div>
                <div class="rounded-lg bg-slate-50 border border-slate-200 p-3">
                    <div class="text-[11px] uppercase tracking-wider text-slate-400">Username</div>
                    <div class="font-mono text-xs font-semibold text-slate-800 mt-0.5"><?= e($dbConfig['username']) ?></div>
                </div>
            </div>

            <?php if (!empty($connectionError)): ?>
                <div class="rounded-lg border border-rose-200 bg-rose-50 p-4 text-xs text-rose-800 space-y-1">
                    <div class="font-semibold">Connection Error:</div>
                    <div class="font-mono break-all"><?= e($connectionError) ?></div>
                    <p class="pt-1 text-rose-700">
                        Make sure MySQL is running (e.g. via XAMPP/Laragon/WAMP), verify credentials in
                        <code>config/db.php</code> (or create <code>config/db.local.php</code>), and import
                        <code>garmenttrack.sql</code> below if the database has not been created yet.
                    </p>
                </div>
            <?php endif; ?>
        </div>
    </div>

    <!-- One-click SQL Import / Reset -->
    <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="px-6 py-4 border-b border-slate-200 bg-slate-50/70">
            <h2 class="text-base font-semibold text-slate-900">Import / Reset from <code>garmenttrack.sql</code></h2>
            <p class="text-xs text-slate-500 mt-0.5">
                Executes <code>garmenttrack.sql</code> (recreates all 10 tables, sample data, 4 views, and 2 shipment triggers).
            </p>
        </div>
        <div class="p-6 space-y-4 text-sm text-slate-600">
            <div class="rounded-lg border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-800">
                <strong>Warning:</strong> Running the SQL import executes <code>DROP DATABASE IF EXISTS garmenttrack</code>
                and resets all data back to the initial sample dataset in <code>garmenttrack.sql</code>.
            </div>
            <form method="post"
                  action="<?= e(buildUrl(['page' => 'setup'])) ?>"
                  onsubmit="return confirm('This will drop and recreate the garmenttrack database with sample data from garmenttrack.sql. Continue?');">
                <input type="hidden" name="csrf_token" value="<?= e(csrfToken()) ?>">
                <input type="hidden" name="form_action" value="import_sql">
                <button type="submit"
                        class="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 transition-colors">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/>
                    </svg>
                    Import / Reset garmenttrack.sql Now
                </button>
            </form>
        </div>
    </div>
</div>

