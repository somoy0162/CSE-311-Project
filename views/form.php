<?php
/**
 * Dynamic Insert / Modify form for any GarmentTrack base table.
 *
 * Expected variables:
 *   $tableKey, $entityMeta, $mode ('add'|'edit'), $recordId, $values, $errors, $fkOptions, $dbError
 */

$isEdit = ($mode === 'edit');
$pkCol = $entityMeta['pk'];
?>

<div class="max-w-3xl mx-auto">
    <div class="mb-4 flex items-center justify-between">
        <a href="<?= e(buildUrl(['table' => $tableKey])) ?>"
           class="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900">
            &larr; Back to <?= e($entityMeta['label']) ?>
        </a>
        <?php if ($isEdit): ?>
            <span class="font-mono text-xs px-2.5 py-1 rounded-md bg-slate-200 text-slate-700">
                <?= e($pkCol) ?> = #<?= e($recordId) ?>
            </span>
        <?php endif; ?>
    </div>

    <div class="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="px-6 py-4 border-b border-slate-200 bg-slate-50/70">
            <h2 class="text-base font-semibold text-slate-900">
                <?= $isEdit ? 'Modify ' . e($entityMeta['singular']) : 'Add New ' . e($entityMeta['singular']) ?>
            </h2>
            <p class="text-xs text-slate-500 mt-0.5"><?= e($entityMeta['description']) ?></p>
        </div>

        <form method="post"
              action="<?= e(buildUrl(['table' => $tableKey, 'action' => $isEdit ? 'edit' : 'add', 'id' => $isEdit ? $recordId : null])) ?>"
              class="p-6 space-y-5">
            <input type="hidden" name="csrf_token" value="<?= e(csrfToken()) ?>">
            <input type="hidden" name="form_action" value="<?= $isEdit ? 'update' : 'insert' ?>">
            <input type="hidden" name="table" value="<?= e($tableKey) ?>">
            <?php if ($isEdit): ?>
                <input type="hidden" name="id" value="<?= e($recordId) ?>">
            <?php endif; ?>

            <?php if (!empty($dbError)): ?>
                <div class="rounded-lg border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-800">
                    <strong class="font-semibold">Database Rejected Change:</strong> <?= e($dbError) ?>
                </div>
            <?php endif; ?>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <?php foreach ($entityMeta['columns'] as $colName => $colMeta): ?>
                    <?php
                    $type = $colMeta['type'] ?? 'text';
                    if ($type === 'pk' || !empty($colMeta['readonly'])) {
                        continue;
                    }

                    $val = $values[$colName] ?? ($colMeta['default'] ?? '');
                    $fieldError = $errors[$colName] ?? null;
                    $isRequired = !empty($colMeta['required']);
                    $fullWidth = ($type === 'textarea');
                    $inputClasses = 'w-full rounded-lg border px-3 py-2 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 '
                        . ($fieldError
                            ? 'border-rose-400 focus:ring-rose-500 focus:border-rose-500'
                            : 'border-slate-300 focus:ring-indigo-500 focus:border-indigo-500');
                    ?>
                    <div class="<?= $fullWidth ? 'sm:col-span-2' : '' ?>">
                        <label for="field_<?= e($colName) ?>" class="block text-sm font-medium text-slate-700 mb-1.5">
                            <?= e($colMeta['label']) ?>
                            <?php if ($isRequired): ?>
                                <span class="text-rose-500">*</span>
                            <?php else: ?>
                                <span class="text-xs font-normal text-slate-400">(optional)</span>
                            <?php endif; ?>
                        </label>

                        <?php if ($type === 'fk'): ?>
                            <select id="field_<?= e($colName) ?>" name="<?= e($colName) ?>" <?= $isRequired ? 'required' : '' ?> class="<?= $inputClasses ?>">
                                <option value="">-- Select <?= e($colMeta['label']) ?> --</option>
                                <?php foreach ($fkOptions[$colName] ?? [] as $opt): ?>
                                    <option value="<?= e($opt['id']) ?>" <?= ((string) $val === (string) $opt['id']) ? 'selected' : '' ?>>
                                        #<?= e($opt['id']) ?> &mdash; <?= e($opt['label']) ?>
                                    </option>
                                <?php endforeach; ?>
                            </select>

                        <?php elseif ($type === 'enum'): ?>
                            <select id="field_<?= e($colName) ?>" name="<?= e($colName) ?>" <?= $isRequired ? 'required' : '' ?> class="<?= $inputClasses ?>">
                                <?php if (!$isRequired): ?>
                                    <option value="">-- Select --</option>
                                <?php endif; ?>
                                <?php foreach ($colMeta['options'] ?? [] as $opt): ?>
                                    <option value="<?= e($opt) ?>" <?= ((string) $val === (string) $opt) ? 'selected' : '' ?>>
                                        <?= e($opt) ?>
                                    </option>
                                <?php endforeach; ?>
                            </select>

                        <?php elseif ($type === 'textarea'): ?>
                            <textarea id="field_<?= e($colName) ?>"
                                      name="<?= e($colName) ?>"
                                      rows="3"
                                      <?= !empty($colMeta['maxlength']) ? 'maxlength="' . (int) $colMeta['maxlength'] . '"' : '' ?>
                                      <?= $isRequired ? 'required' : '' ?>
                                      placeholder="<?= e($colMeta['placeholder'] ?? '') ?>"
                                      class="<?= $inputClasses ?>"><?= e($val) ?></textarea>

                        <?php elseif ($type === 'number' || $type === 'decimal'): ?>
                            <input type="number"
                                   id="field_<?= e($colName) ?>"
                                   name="<?= e($colName) ?>"
                                   value="<?= e($val) ?>"
                                   <?= isset($colMeta['min']) ? 'min="' . e($colMeta['min']) . '"' : '' ?>
                                   step="<?= e($colMeta['step'] ?? '1') ?>"
                                   <?= $isRequired ? 'required' : '' ?>
                                   class="<?= $inputClasses ?>">

                        <?php elseif ($type === 'date'): ?>
                            <input type="date"
                                   id="field_<?= e($colName) ?>"
                                   name="<?= e($colName) ?>"
                                   value="<?= e($val) ?>"
                                   <?= $isRequired ? 'required' : '' ?>
                                   class="<?= $inputClasses ?>">

                        <?php else: ?>
                            <input type="<?= e($type === 'email' ? 'email' : ($type === 'tel' ? 'tel' : 'text')) ?>"
                                   id="field_<?= e($colName) ?>"
                                   name="<?= e($colName) ?>"
                                   value="<?= e($val) ?>"
                                   <?= !empty($colMeta['maxlength']) ? 'maxlength="' . (int) $colMeta['maxlength'] . '"' : '' ?>
                                   <?= $isRequired ? 'required' : '' ?>
                                   placeholder="<?= e($colMeta['placeholder'] ?? '') ?>"
                                   class="<?= $inputClasses ?>">
                        <?php endif; ?>

                        <?php if ($fieldError): ?>
                            <p class="mt-1 text-xs text-rose-600"><?= e($fieldError) ?></p>
                        <?php elseif (!empty($colMeta['help'])): ?>
                            <p class="mt-1 text-xs text-slate-500"><?= e($colMeta['help']) ?></p>
                        <?php endif; ?>
                    </div>
                <?php endforeach; ?>
            </div>

            <?php if ($tableKey === 'quality_check'): ?>
                <div id="qcBalanceHint" class="rounded-lg bg-slate-50 border border-slate-200 px-3.5 py-2.5 text-xs text-slate-600">
                    QC Balance Check: Passed + Rejected must equal Inspected Qty.
                </div>
            <?php endif; ?>

            <div class="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
                <a href="<?= e(buildUrl(['table' => $tableKey])) ?>"
                   class="px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50">
                    Cancel
                </a>
                <button type="submit"
                        class="px-5 py-2 text-sm font-medium rounded-lg bg-indigo-600 text-white shadow-sm hover:bg-indigo-700 transition-colors">
                    <?= $isEdit ? 'Save Changes' : 'Insert ' . e($entityMeta['singular']) ?>
                </button>
            </div>
        </form>
    </div>
</div>

<?php if ($tableKey === 'quality_check'): ?>
<script>
(function () {
    const inspected = document.getElementById('field_inspected_qty');
    const passed = document.getElementById('field_passed_qty');
    const rejected = document.getElementById('field_rejected_qty');
    const hint = document.getElementById('qcBalanceHint');
    if (!inspected || !passed || !rejected || !hint) return;

    function syncRejected() {
        const i = parseInt(inspected.value, 10);
        const p = parseInt(passed.value, 10);
        if (!isNaN(i) && !isNaN(p) && i >= p && p >= 0) {
            rejected.value = i - p;
        }
        updateHint();
    }

    function updateHint() {
        const i = parseInt(inspected.value || '0', 10);
        const p = parseInt(passed.value || '0', 10);
        const r = parseInt(rejected.value || '0', 10);
        if (i > 0 && p + r === i) {
            hint.className = 'rounded-lg bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs text-emerald-700 font-medium';
            hint.textContent = `Valid QC balance: ${p} passed + ${r} rejected = ${i} inspected.`;
        } else {
            hint.className = 'rounded-lg bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-800';
            hint.textContent = `Current sum: ${p} + ${r} = ${p + r} (target Inspected Qty: ${i}).`;
        }
    }

    inspected.addEventListener('input', syncRejected);
    passed.addEventListener('input', syncRejected);
    rejected.addEventListener('input', updateHint);
    updateHint();
})();
</script>
<?php endif; ?>

