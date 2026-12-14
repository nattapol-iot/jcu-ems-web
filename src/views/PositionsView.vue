<script>
var k = 'position'
</script>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { departmentApi } from '../api/department.js'
import { positionApi } from '../api/position.js'
import BaseAlert from '../components/base/BaseAlert.vue'
import BaseButton from '../components/base/BaseButton.vue'
import BaseInput from '../components/base/BaseInput.vue'
import BaseModal from '../components/base/BaseModal.vue'
import BaseSelect from '../components/base/BaseSelect.vue'
import BaseCheckbox from '../components/crud/BaseCheckbox.vue'
import BaseDataTable from '../components/crud/BaseDataTable.vue'
import BaseIconButton from '../components/crud/BaseIconButton.vue'
import BaseSkeleton from '../components/crud/BaseSkeleton.vue'
import BaseStatusBadge from '../components/crud/BaseStatusBadge.vue'
import { IconPencil, IconPlus, IconTrash } from '../components/icons.js'
import { useConfirm } from '../composables/useConfirm.js'
import { useCrudForm } from '../composables/useCrudForm.js'
import { E as ce, useCrudList } from '../composables/useCrudList.js'
import { useI18n } from '../composables/useI18n.js'
import { usePermission } from '../stores/bms.js'
import { useSessionStore } from '../stores/session.js'
const A = computed(() => useSessionStore().adminDeptCode)
const j = (e) => e.deptCode === A.value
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
  setError,
  load,
  search,
  setPageSize,
  toggleSort,
  exportAll,
  remove,
} = useCrudList(positionApi)
const {
  open,
  editingKey,
  form,
  loading: ve,
  saving,
  error: ye,
  fieldErrors,
  retryable: be,
  openCreate,
  openEdit,
  save,
} = useCrudForm(positionApi, {
  empty: () => ({
    positionName: '',
    deptCode: '',
    isActive: true,
  }),
  toInput: (e) => ({
    positionName: e.positionName,
    deptCode: e.deptCode,
    isActive: e.isActive,
  }),
})
const X = ref([])
const Z = computed(
  () => !!editingKey.value && items.value.some((e) => e.positionCode === editingKey.value && j(e)),
)
const Q = computed(() => [
  {
    key: 'positionCode',
    label: t('positions.code'),
    width: '9rem',
    primary: true,
    sortable: true,
    searchable: true,
  },
  {
    key: 'positionName',
    label: t('positions.name'),
    nowrap: false,
    sortable: true,
    searchable: true,
    cardTitle: true,
  },
  {
    key: 'deptName',
    label: t('positions.department'),
    nowrap: false,
    sortable: true,
    searchable: true,
    exportValue: (e) => e.deptName ?? e.deptCode,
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
async function Ce(e) {
  if (
    await confirm(
      t('positions.deleteConfirm', {
        name: e.positionName,
      }),
    )
  )
    await remove(e.positionCode)
}
onMounted(async () => {
  await load()
  try {
    const e = await ce(departmentApi)
    X.value = e
      .filter((e) => e.isActive)
      .map((e) => ({
        value: e.deptCode,
        label: `${e.deptCode} - ${e.deptName}`,
      }))
  } catch (e) {
    setError(e, {
      retry: false,
    })
  }
})
</script>

<template>
  <section class="space-y-5">
    <BaseAlert :message="error" :retryable="retryable" :busy="loading" :keeps-input="false" @retry="load()" />
    <BaseDataTable
      :columns="Q"
      :rows="items"
      :row-key="e => e.positionCode"
      :loading="loading"
      :meta="meta"
      :sort="sort"
      @search="search"
      @page="load"
      @page-size="setPageSize"
      @sort="toggleSort"
      exportable
      :exporting="exporting"
      @export="exportAll(Q, $event, t('positions.title'))"
      v-model:query="query.q"
      v-model:field="query.field"
    >
      <template #toolbar>
        <BaseButton v-if="can(k, 'create')" :icon="IconPlus" icon-only-mobile @click="openCreate">{{ t('positions.add') }}</BaseButton>
      </template>
      <template #empty>{{ query.q ? t('table.noMatch') : t('positions.empty') }}</template>
      <template #cell-positionCode="{ row }">{{ row.positionCode }}</template>
      <template #cell-deptName="{ row: e }">
        <span class="text-slate-600 dark:text-slate-300">{{ e.deptName ?? e.deptCode }}</span>
      </template>
      <template #cell-status="{ row: e }">
        <BaseStatusBadge :active="e.isActive" />
      </template>
      <template #cell-actions="{ row: t_5 }">
        <div class="flex items-center justify-end gap-0.5">
          <BaseIconButton
            v-if="can(k, 'edit')"
            :icon="IconPencil"
            :label="t('common.edit')"
            @click="openEdit(t_5.positionCode)"
          />
          <BaseIconButton
            v-if="can(k, 'delete') &amp;&amp; !j(t_5)"
            :icon="IconTrash"
            :label="t('common.delete')"
            tone="danger"
            @click="Ce(t_5)"
          />
        </div>
      </template>
    </BaseDataTable>
    <BaseModal :title="editingKey ? t('positions.edit') : t('positions.add')" :busy="saving" v-model="open">
      <template #footer>
        <BaseButton variant="ghost" :disabled="saving" @click="open.value = false">{{ t('common.cancel') }}</BaseButton>
        <BaseButton type="submit" form="position-form" :loading="saving">{{ saving ? t('common.saving') : t('common.save') }}</BaseButton>
      </template>
      <template #default>
        <BaseSkeleton v-if="ve" :fields="3" />
        <form v-else id="position-form" class="space-y-4" @submit.prevent="$">
          <BaseAlert :message="ye" :retryable="be" :busy="saving" @retry="$" />
          <BaseInput
            :model-value="editingKey ?? ''"
            :label="t('positions.code')"
            :placeholder="t('common.codeAuto')"
            disabled
          />
          <BaseInput
            :label="t('positions.name')"
            :hint="t('common.englishHint')"
            :maxlength="50"
            :error="fieldErrors.positionName"
            required
            v-model="form.positionName"
          />
          <BaseSelect
            :label="t('positions.department')"
            :options="X"
            :placeholder="t('positions.selectDepartment')"
            :hint="Z ? t('positions.adminDeptLocked') : undefined"
            :error="fieldErrors.deptCode"
            :disabled="Z"
            required
            v-model="form.deptCode"
          />
          <BaseCheckbox :label="t('common.active')" v-model="form.isActive" />
        </form>
      </template>
    </BaseModal>
  </section>
</template>
