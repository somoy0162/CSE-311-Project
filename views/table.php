<?php
/**
 * Table & SQL View browser with live search, column sorting, pagination,
 * and Edit/Delete actions for base tables.
 *
 * Expected variables: $tableKey, $entityMeta, $result, $search
 */

$isBaseTable = ($entityMeta['kind'] ?? 'table') === 'table';
$pkCol = $entityMeta['pk'];
$columns = $entityMeta['columns'];
$rows = $result['rows'];
$total = $result['total'];
$page = $result['page'];
$totalPages = $result['totalPages'];
$sortCol = $result['sortCol'];
$sortDir = $result['sortDir'];
?>

<div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
    <!-- Toolbar: Search + Summary + Mode Badge -->
    <div class="p-4 sm:px-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-slate-50/60">
        <form method="get" action="index.php" class="flex items-center gap-2 w-full sm:max-w-md">
            <input type="hidden" name="table" value="<?= e($tableKey) ?>">
            <?php if ($sortCol !== ''): ?>
                <input type="hidden" name="sort" value="<?= e($sortCol) ?>">
                <input type="hidden" name="dir" value="<?= e($sortDir) ?>">
            <?php endif; ?>
            <div class="relative flex-1">
                <svg class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
                <input type="text"
                       name="q"
                       value="<?= e($search) ?>"
                       placeholder="Search <?= e(strtolower($entityMeta['label'])) ?>..."
                       class="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
            </div>
            <button type="submit"
                    class="px-3.5 py-2 text-sm font-medium rounded-lg bg-slate-800 text-white hover:bg-slate-700 transition-colors">
                Search
            </button>
            <?php if ($search !== ''): ?>
                <a href="<?= e(buildUrl(['table' => $tableKey])) ?>"
                   class="px-3 py-2 text-sm font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 transition-colors">
                    Clear
                </a>
            <?php endif; ?>
        </form>

        <div class="flex items-center gap-3 text-xs text-slate-500">
            <span>
                Showing <strong class="text-slate-800"><?= count($rows) ?></strong> of
                <strong class="text-slate-800"><?= number_format($total) ?></strong> record<?= $total === 1 ? '' : 's' ?>
            </span>
            <?php if (!$isBaseTable): ?>
                <span class="inline-flex items-center rounded-full bg-slate-200/80 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                    Read-Only SQL View
                </span>
            <?php else: ?>
                <span class="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-600/20">
                    Table: <?= e($tableKey) ?>
                </span>
            <?php endif; ?>
        </div>
    </div>

    <!-- Data Table -->
    <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-slate-200 text-sm">
            <thead class="bg-slate-50">
                <tr>
                    <?php foreach ($columns as $colName => $colMeta): ?>
                        <?php
                        $isCurrentSort = ($sortCol === $colName);
                        $nextDir = ($isCurrentSort && $sortDir === 'ASC') ? 'DESC' : 'ASC';
                        $sortUrl = buildUrl([
                            'table' => $tableKey,
                            'q'     => $search,
                            'sort'  => $colName,
                            'dir'   => $nextDir,
                        ]);
                        ?>
                        <th scope="col" class="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-600 whitespace-nowrap">
                            <a href="<?= e($sortUrl) ?>" class="inline-flex items-center gap-1 hover:text-indigo-600 group">
                                <span><?= e($colMeta['label']) ?></span>
                                <?php if ($isCurrentSort): ?>
                                    <span class="text-indigo-600 font-bold"><?= $sortDir === 'ASC' ? '↑' : '↓' ?></span>
                                <?php else: ?>
                                    <span class="text-slate-300 opacity-0 group-hover:opacity-100">↕</span>
                                <?php endif; ?>
                            </a>
                        </th>
                    <?php endforeach; ?>
                    <?php if ($isBaseTable): ?>
                        <th scope="col" class="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-600 whitespace-nowrap">
                            Actions
                        </th>
                    <?php endif; ?>
                </tr>
            </thead>
            <tbody class="divide-y divide-slate-100 bg-white">
                <?php if (empty($rows)): ?>
                    <tr>
                        <td colspan="<?= count($columns) + ($isBaseTable ? 1 : 0) ?>" class="px-6 py-12 text-center">
                            <div class="text-slate-400 text-sm">
                                <?php if ($search !== ''): ?>
                                    No records matched "<span class="font-medium text-slate-600"><?= e($search) ?></span>".
                                <?php else: ?>
                                    No records found in <?= e($entityMeta['label']) ?>.
                                <?php endif; ?>
                            </div>
                            <?php if ($isBaseTable): ?>
                                <div class="mt-3">
                                    <a href="<?= e(buildUrl(['table' => $tableKey, 'action' => 'add'])) ?>"
                                       class="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-medium text-white hover:bg-indigo-700">
                                        + Add First <?= e($entityMeta['singular']) ?>
                                    </a>
                                </div>
                            <?php endif; ?>
                        </td>
                    </tr>
                <?php else: ?>
                    <?php foreach ($rows as $row): ?>
                        <tr class="hover:bg-slate-50/90 transition-colors">
                            <?php foreach ($columns as $colName => $colMeta): ?>
                                <td class="px-4 py-3 text-slate-700 align-middle">
                                    <?= formatCellValue($row, $colName, $colMeta) ?>
                                </td>
                            <?php endforeach; ?>

                            <?php if ($isBaseTable): ?>
                                <?php $rowId = $row[$pkCol]; ?>
                                <td class="px-4 py-3 text-right whitespace-nowrap align-middle">
                                    <div class="inline-flex items-center gap-1.5">
                                        <a href="<?= e(buildUrl(['table' => $tableKey, 'action' => 'edit', 'id' => $rowId])) ?>"
                                           class="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-700 transition-colors">
                                            Edit
                                        </a>
                                        <button type="button"
                                                onclick="openDeleteModal('<?= e($tableKey) ?>', '<?= e($rowId) ?>', '<?= e($entityMeta['singular']) ?> #<?= e($rowId) ?>')"
                                                class="inline-flex items-center gap-1 rounded-md border border-rose-200 bg-white px-2.5 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50 transition-colors">
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            <?php endif; ?>
                        </tr>
                    <?php endforeach; ?>
                <?php endif; ?>
            </tbody>
        </table>
    </div>

    <!-- Pagination -->
    <?php if ($totalPages > 1): ?>
        <div class="px-4 sm:px-5 py-3 border-t border-slate-200 bg-slate-50/60 flex items-center justify-between gap-4 text-xs">
            <div class="text-slate-500">
                Page <strong class="text-slate-800"><?= $page ?></strong> of <strong class="text-slate-800"><?= $totalPages ?></strong>
            </div>
            <div class="flex items-center gap-1.5">
                <?php if ($page > 1): ?>
                    <a href="<?= e(buildUrl(['table' => $tableKey, 'q' => $search, 'sort' => $sortCol, 'dir' => $sortDir, 'p' => $page - 1])) ?>"
                       class="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 font-medium">
                        &larr; Previous
                    </a>
                <?php endif; ?>
                <?php if ($page < $totalPages): ?>
                    <a href="<?= e(buildUrl(['table' => $tableKey, 'q' => $search, 'sort' => $sortCol, 'dir' => $sortDir, 'p' => $page + 1])) ?>"
                       class="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 font-medium">
                        Next &rarr;
                    </a>
                <?php endif; ?>
            </div>
        </div>
    <?php endif; ?>
</div>

<?php if ($isBaseTable): ?>
<!-- Delete Confirmation Modal -->
<div id="deleteModal" class="fixed inset-0 z-50 hidden items-center justify-center bg-slate-900/50 p-4">
    <div class="bg-white rounded-xl shadow-xl border border-slate-200 max-w-md w-full p-6 space-y-4">
        <div class="flex items-start gap-3">
            <div class="h-10 w-10 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                </svg>
            </div>
            <div>
                <h3 class="text-base font-semibold text-slate-900">Confirm Deletion</h3>
                <p class="text-sm text-slate-600 mt-1">
                    Are you sure you want to delete <strong id="deleteLabel" class="text-slate-900"></strong>?
                    This action cannot be undone.
                </p>
            </div>
        </div>
        <form method="post" action="<?= e(buildUrl(['table' => $tableKey])) ?>" class="flex items-center justify-end gap-2 pt-2">
            <input type="hidden" name="csrf_token" value="<?= e(csrfToken()) ?>">
            <input type="hidden" name="form_action" value="delete">
            <input type="hidden" name="table" value="<?= e($tableKey) ?>">
            <input type="hidden" name="id" id="deleteRecordId" value="">
            <button type="button" onclick="closeDeleteModal()"
                    class="px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50">
                Cancel
            </button>
            <button type="submit"
                    class="px-4 py-2 text-sm font-medium rounded-lg bg-rose-600 text-white hover:bg-rose-700">
                Delete Record
            </button>
        </form>
    </div>
</div>

<script>
function openDeleteModal(table, id, label) {
    document.getElementById('deleteRecordId').value = id;
    document.getElementById('deleteLabel').textContent = label;
    const modal = document.getElementById('deleteModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}
function closeDeleteModal() {
    const modal = document.getElementById('deleteModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}
</script>
<?php endif; ?>

