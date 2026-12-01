<?php
/**
 * Dashboard view displaying KPI summary cards, quick actions, order progress,
 * delay risk alerts, line performance, and top defect counts.
 *
 * Expected variables: $dashboard, $schema, $counts
 */

$stats = $dashboard['stats'];
$orderProgress = $dashboard['orderProgress'];
$ordersAtRisk = $dashboard['ordersAtRisk'];
$linePerf = $dashboard['linePerf'];
$topDefects = $dashboard['topDefects'];
?>

<!-- KPI Cards -->
<div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
    <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <div class="flex items-center justify-between">
            <span class="text-xs font-medium uppercase tracking-wider text-slate-500">Total Orders</span>
            <span class="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
                </svg>
            </span>
        </div>
        <div class="mt-3 text-2xl font-bold text-slate-900 tabular-nums"><?= number_format($stats['total_orders']) ?></div>
        <div class="mt-1 text-xs text-slate-500">Across <?= number_format($stats['total_buyers']) ?> international buyers</div>
    </div>

    <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <div class="flex items-center justify-between">
            <span class="text-xs font-medium uppercase tracking-wider text-slate-500">Ordered vs. Shipped</span>
            <span class="p-2 rounded-lg bg-emerald-50 text-emerald-600">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"/>
                </svg>
            </span>
        </div>
        <div class="mt-3 text-2xl font-bold text-slate-900 tabular-nums"><?= number_format($stats['shipped_pieces']) ?> <span class="text-sm font-normal text-slate-400">/ <?= number_format($stats['total_pieces']) ?></span></div>
        <div class="mt-1 text-xs text-slate-500"><?= number_format($stats['total_shipments']) ?> shipment invoices recorded</div>
    </div>

    <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <div class="flex items-center justify-between">
            <span class="text-xs font-medium uppercase tracking-wider text-slate-500">Production Lines</span>
            <span class="p-2 rounded-lg bg-sky-50 text-sky-600">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                </svg>
            </span>
        </div>
        <div class="mt-3 text-2xl font-bold text-slate-900 tabular-nums"><?= number_format($stats['active_lines']) ?></div>
        <div class="mt-1 text-xs text-slate-500">Active factory sewing lines</div>
    </div>

    <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <div class="flex items-center justify-between">
            <span class="text-xs font-medium uppercase tracking-wider text-slate-500">Orders at Risk</span>
            <span class="p-2 rounded-lg <?= count($ordersAtRisk) > 0 ? 'bg-rose-50 text-rose-600' : 'bg-emerald-50 text-emerald-600' ?>">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                </svg>
            </span>
        </div>
        <div class="mt-3 text-2xl font-bold tabular-nums <?= count($ordersAtRisk) > 0 ? 'text-rose-600' : 'text-emerald-600' ?>">
            <?= count($ordersAtRisk) ?>
        </div>
        <div class="mt-1 text-xs text-slate-500">Due &le; 30 days &amp; &lt; 90% packed</div>
    </div>
</div>

<!-- Quick Add Shortcuts -->
<div class="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
    <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
            <h2 class="text-sm font-semibold text-slate-900">Quick Insert Actions</h2>
            <p class="text-xs text-slate-500">Jump straight to creating records in any core table.</p>
        </div>
        <div class="flex flex-wrap gap-2">
            <?php
            $shortcuts = [
                'buyer'           => '+ Buyer',
                'orders'          => '+ Order',
                'style'           => '+ Style',
                'production_log'  => '+ Production Log',
                'quality_check'   => '+ Quality Check',
                'shipment'        => '+ Shipment',
            ];
            foreach ($shortcuts as $tbl => $lbl): ?>
                <a href="<?= e(buildUrl(['table' => $tbl, 'action' => 'add'])) ?>"
                   class="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-700 transition-colors">
                    <?= e($lbl) ?>
                </a>
            <?php endforeach; ?>
        </div>
    </div>
</div>

<!-- Order Progress (v_order_progress) -->
<div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
    <div class="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
        <div>
            <h2 class="text-sm font-semibold text-slate-900">Order Production Progress</h2>
            <p class="text-xs text-slate-500">Live data from SQL view <code class="text-indigo-600">v_order_progress</code></p>
        </div>
        <a href="<?= e(buildUrl(['table' => 'orders'])) ?>" class="text-xs font-medium text-indigo-600 hover:text-indigo-800">Manage Orders &rarr;</a>
    </div>
    <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-slate-200 text-sm">
            <thead class="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <tr>
                    <th class="px-4 py-3 text-left">Order</th>
                    <th class="px-4 py-3 text-left">Buyer</th>
                    <th class="px-4 py-3 text-left">Due Date</th>
                    <th class="px-4 py-3 text-left">Status</th>
                    <th class="px-4 py-3 text-right">Cut</th>
                    <th class="px-4 py-3 text-right">Sewn</th>
                    <th class="px-4 py-3 text-right">Finished</th>
                    <th class="px-4 py-3 text-right">Packed</th>
                    <th class="px-4 py-3 text-left">Completion</th>
                </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 bg-white">
                <?php foreach ($orderProgress as $row): ?>
                    <tr class="hover:bg-slate-50/80">
                        <td class="px-4 py-3 font-medium text-slate-900 whitespace-nowrap"><?= e($row['order_no']) ?></td>
                        <td class="px-4 py-3 text-slate-600"><?= e($row['buyer_name']) ?></td>
                        <td class="px-4 py-3 font-mono text-xs text-slate-600 whitespace-nowrap"><?= e($row['shipment_date']) ?></td>
                        <td class="px-4 py-3 whitespace-nowrap"><?= renderBadge((string) $row['status']) ?></td>
                        <td class="px-4 py-3 text-right font-mono tabular-nums text-slate-700"><?= number_format((int) $row['cut_qty']) ?></td>
                        <td class="px-4 py-3 text-right font-mono tabular-nums text-slate-700"><?= number_format((int) $row['sewn_qty']) ?></td>
                        <td class="px-4 py-3 text-right font-mono tabular-nums text-slate-700"><?= number_format((int) $row['finished_qty']) ?></td>
                        <td class="px-4 py-3 text-right font-mono tabular-nums text-slate-900 font-medium"><?= number_format((int) $row['packed_qty']) ?> <span class="text-slate-400 font-normal">/ <?= number_format((int) $row['total_quantity']) ?></span></td>
                        <td class="px-4 py-3"><?= formatCellValue($row, 'completion_pct', ['type' => 'percent']) ?></td>
                    </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
    </div>
</div>

<!-- Lower 2-column insights -->
<div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
    <!-- Orders at Risk -->
    <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <div>
                <h2 class="text-sm font-semibold text-slate-900">Delay Risk Alerts</h2>
                <p class="text-xs text-slate-500">From SQL view <code class="text-indigo-600">v_orders_at_risk</code></p>
            </div>
            <a href="<?= e(buildUrl(['table' => 'v_orders_at_risk'])) ?>" class="text-xs font-medium text-indigo-600 hover:text-indigo-800">View All &rarr;</a>
        </div>
        <?php if (empty($ordersAtRisk)): ?>
            <div class="p-6 text-center text-sm text-slate-500">No orders are currently flagged at risk of delay.</div>
        <?php else: ?>
            <div class="divide-y divide-slate-100">
                <?php foreach ($ordersAtRisk as $risk): ?>
                    <div class="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-slate-50">
                        <div>
                            <div class="font-medium text-sm text-slate-900"><?= e($risk['order_no']) ?> <span class="font-normal text-slate-500">&mdash; <?= e($risk['buyer_name']) ?></span></div>
                            <div class="text-xs text-slate-500 mt-0.5">Due <?= e($risk['shipment_date']) ?> &bull; Packed <?= number_format((int) $risk['packed_qty']) ?> / <?= number_format((int) $risk['total_quantity']) ?> (<?= e($risk['completion_pct']) ?>%)</div>
                        </div>
                        <div class="shrink-0"><?= formatCellValue($risk, 'days_left', ['type' => 'days_left']) ?></div>
                    </div>
                <?php endforeach; ?>
            </div>
        <?php endif; ?>
    </div>

    <!-- Line Performance & Top Defects -->
    <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <div>
                <h2 class="text-sm font-semibold text-slate-900">Line Performance &amp; Top Defects</h2>
                <p class="text-xs text-slate-500">From <code class="text-indigo-600">v_line_performance</code> &amp; <code class="text-indigo-600">qc_defect</code></p>
            </div>
            <a href="<?= e(buildUrl(['table' => 'v_line_performance'])) ?>" class="text-xs font-medium text-indigo-600 hover:text-indigo-800">Details &rarr;</a>
        </div>
        <div class="p-5 space-y-5">
            <div class="overflow-x-auto">
                <table class="min-w-full text-xs">
                    <thead>
                        <tr class="text-left text-slate-500 border-b border-slate-200">
                            <th class="pb-2 font-semibold">Line</th>
                            <th class="pb-2 font-semibold">Supervisor</th>
                            <th class="pb-2 font-semibold text-right">Sewn Qty</th>
                            <th class="pb-2 font-semibold text-right">Reject Rate</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100">
                        <?php foreach ($linePerf as $lp): ?>
                            <tr>
                                <td class="py-2 font-medium text-slate-800"><?= e($lp['line_name']) ?></td>
                                <td class="py-2 text-slate-600"><?= e($lp['supervisor_name']) ?></td>
                                <td class="py-2 text-right font-mono tabular-nums"><?= number_format((int) $lp['total_sewn_qty']) ?></td>
                                <td class="py-2 text-right"><?= $lp['reject_rate_pct'] !== null ? formatCellValue($lp, 'reject_rate_pct', ['type' => 'percent_raw']) : '<span class="text-slate-400">—</span>' ?></td>
                            </tr>
                        <?php endforeach; ?>
                    </tbody>
                </table>
            </div>

            <?php if (!empty($topDefects)): ?>
                <div class="pt-3 border-t border-slate-100">
                    <h3 class="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">Top Reported Defects</h3>
                    <div class="flex flex-wrap gap-2">
                        <?php foreach ($topDefects as $def): ?>
                            <div class="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs">
                                <span class="font-medium text-slate-800"><?= e($def['defect_name']) ?></span>
                                <?= renderBadge((string) $def['severity']) ?>
                                <span class="font-mono font-semibold text-slate-700"><?= number_format((int) $def['total_defects']) ?></span>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            <?php endif; ?>
        </div>
    </div>
</div>

