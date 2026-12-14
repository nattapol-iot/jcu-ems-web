<script>
var j = 'department'
</script>

<script setup>
import { computed, onMounted } from 'vue'
import { departmentApi } from '../api/department.js'
import BaseAlert from '../components/base/BaseAlert.vue'
import BaseButton from '../components/base/BaseButton.vue'
import BaseInput from '../components/base/BaseInput.vue'
import BaseModal from '../components/base/BaseModal.vue'
import BaseCheckbox from '../components/crud/BaseCheckbox.vue'
import BaseDataTable from '../components/crud/BaseDataTable.vue'
import BaseIconButton from '../components/crud/BaseIconButton.vue'
import BaseSkeleton from '../components/crud/BaseSkeleton.vue'
import BaseStatusBadge from '../components/crud/BaseStatusBadge.vue'
import { IconPencil, IconPlus, IconTrash } from '../components/icons.js'
import { useConfirm } from '../composables/useConfirm.js'
import { useCrudForm } from '../composables/useCrudForm.js'
import { useCrudList } from '../composables/useCrudList.js'
import { useI18n } from '../composables/useI18n.js'
import { formatDateTime } from '../lib/format.js'
import { usePermission } from '../stores/bms.js'
import { useSessionStore } from '../stores/session.js'
const M = computed(() => useSessionStore().adminDeptCode)
const { t } = useI18n()
const { can } = usePermission()
const { confirm } = useConfirm()
const {
  items,
  meta,
  query,
  sort,
  loading,
  exporting,
  error,
  retryable,
  load,
  search,
  setPageSize,
  toggleSort,
  exportAll,
  remove,
} = useCrudList(departmentApi)
const {
  open,
  editingKey,
  form,
  loading: ue,
  saving,
  error: de,
  fieldErrors,
  retryable: fe,
  openCreate,
  openEdit,
  save,
} = useCrudForm(departmentApi, {
  empty: () => ({
    deptName: '',
    isActive: true,
  }),
  toInput: (e) => ({
    deptName: e.deptName,
    isActive: e.isActive,
  }),
})
const Q = computed(() => [
  {
    key: 'deptCode',
    label: t('departments.code'),
    width: '9rem',
    primary: true,
    sortable: true,
    searchable: true,
  },
  {
    key: 'deptName',
    label: t('departments.name'),
    nowrap: false,
    sortable: true,
    searchable: true,
    cardTitle: true,
  },
  {
    key: 'lastUpdate',
    label: t('common.lastUpdate'),
    width: '13rem',
    sortable: true,
    secondary: true,
    exportValue: (e) => formatDateTime(e.updateDate ?? e.createDate),
  },
  {
    key: 'status',
    label: t('table.status'),
    width: '8rem',
    sortable: true,
    exportValue: (e) => (e.isActive ? t('table.active') : t('table.inactive')),
  },
  {
    key: 'actions',
    label: '',
    align: 'right',
    width: '6rem',
  },
])
async function $() {
  if (await save()) await load()
}
async function ge(e) {
  if (
    await confirm(
      t('departments.deleteConfirm', {
        name: e.deptName,
      }),
    )
  )
    await remove(e.deptCode)
}
onMounted(() => load())
</script>

<template>
  <section class="space-y-5">
    <BaseAlert :message="error" :retryable="retryable" :busy="loading" :keeps-input="false" @retry="load()" />
    <BaseDataTable
      :columns="Q"
      :rows="items"
      :row-key="e => e.deptCode"
      :loading="loading"
      :meta="meta"
      :sort="sort"
      @search="search"
      @page="load"
      @page-size="setPageSize"
      @sort="toggleSort"
      exportable
      :exporting="exporting"
      @export="exportAll(Q, $event, t('departments.title'))"
      v-model:query="query.q"
      v-model:field="query.field"
    >
      <template #toolbar>
        <BaseButton v-if="can(j, 'create')" :icon="IconPlus" icon-only-mobile @click="openCreate">{{ t('departments.add') }}</BaseButton>
      </template>
      <template #empty>{{ query.q ? t('table.noMatch') : t('departments.empty') }}</template>
      <template #cell-deptCode="{ row }">{{ row.deptCode }}</template>
      <template #cell-lastUpdate="{ row: t_5 }">
        <span class="text-slate-500">{{ formatDateTime(t_5.updateDate ?? t_5.createDate) }}</span>
      </template>
      <template #cell-status="{ row: e }">
        <BaseStatusBadge :active="e.isActive" />
      </template>
      <template #cell-actions="{ row: t_6 }">
        <div class="flex items-center justify-end gap-0.5">
          <BaseIconButton
            v-if="can(j, 'edit') &amp;&amp; t_6.deptCode !== M"
            :icon="IconPencil"
            :label="t('common.edit')"
            @click="openEdit(t_6.deptCode)"
          />
          <BaseIconButton
            v-if="can(j, 'delete') &amp;&amp; t_6.deptCode !== M"
            :icon="IconTrash"
            :label="t('common.delete')"
            tone="danger"
            @click="ge(t_6)"
          />
        </div>
      </template>
    </BaseDataTable>
    <BaseModal :title="editingKey ? t('departments.edit') : t('departments.add')" :busy="saving" v-model="open">
      <template #footer>
        <BaseButton variant="ghost" :disabled="saving" @click="open.value = false">{{ t('common.cancel') }}</BaseButton>
        <BaseButton type="submit" form="department-form" :loading="saving">{{ saving ? t('common.saving') : t('common.save') }}</BaseButton>
      </template>
      <template #default>
        <BaseSkeleton v-if="ue" :fields="2" />
        <form v-else id="department-form" class="space-y-4" @submit.prevent="$">
          <BaseAlert :message="de" :retryable="fe" :busy="saving" @retry="$" />
          <BaseInput
            :model-value="editingKey ?? ''"
            :label="t('departments.code')"
            :placeholder="t('common.codeAuto')"
            disabled
          />
          <BaseInput
            :label="t('departments.name')"
            :hint="t('common.englishHint')"
            :maxlength="100"
            :error="fieldErrors.deptName"
            required
            v-model="form.deptName"
          />
          <BaseCheckbox :label="t('common.active')" v-model="form.isActive" />
        </form>
      </template>
    </BaseModal>
  </section>
</template>
