<script>
var T = createLazyApi(() => import('../mock/mockDb.js').then((e) => e.o).then((e) => e.mockUserApi)),
  N = 'user',
  P = 'admin'
</script>

<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { createLazyApi } from '../api/error.js'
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
import { IconCheckCircle, IconKey, IconPencil, IconPlus, IconTrash } from '../components/icons.js'
import { useConfirm } from '../composables/useConfirm.js'
import { useCrudForm } from '../composables/useCrudForm.js'
import { E as xe, useCrudList } from '../composables/useCrudList.js'
import { useFormError } from '../composables/useFormError.js'
import { useI18n } from '../composables/useI18n.js'
import { fullName } from '../lib/format.js'
import { usePermission } from '../stores/bms.js'
import { useSessionStore } from '../stores/session.js'
const { t } = useI18n()
const { can } = usePermission()
const { confirm } = useConfirm()
const { user } = storeToRefs(useSessionStore())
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
} = useCrudList(T)
const {
  open,
  editingKey,
  form,
  loading: Ie,
  saving,
  error: Le,
  fieldErrors,
  retryable: Re,
  openCreate,
  openEdit,
  save,
} = useCrudForm(T, {
  empty: () => ({
    username: '',
    password: '',
    firstName: '',
    lastName: '',
    nickName: '',
    empId: '',
    positionCode: '',
    homePage: '',
    isActive: true,
  }),
  toInput: (e) => ({
    username: e.username,
    password: '',
    firstName: e.firstName ?? '',
    lastName: e.lastName ?? '',
    nickName: e.nickName ?? '',
    empId: e.empId ?? '',
    positionCode: e.positionCode,
    homePage: e.homePage ?? '',
    isActive: e.isActive,
  }),
})
const G = ref([])
const K = computed(() => [
  {
    key: 'username',
    label: t('users.username'),
    primary: true,
    sortable: true,
    searchable: true,
  },
  {
    key: 'name',
    label: t('users.name'),
    nowrap: false,
    sortable: true,
    searchable: true,
    exportValue: (e) => (e.nickName ? `${fullName(e)} (${e.nickName})` : fullName(e)),
  },
  {
    key: 'empId',
    label: t('users.empId'),
    sortable: true,
    searchable: true,
    secondary: true,
  },
  {
    key: 'position',
    label: t('users.position'),
    nowrap: false,
    sortable: true,
    searchable: true,
    exportValue: (e) => [e.positionName ?? e.positionCode, e.deptName].filter(Boolean).join(' / '),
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
const q = ref('')
const J = ref(false)
const { message, fieldErrors: He, retryable: Ue, set, clear } = useFormError()
const Z = ref(false)
watch(open, (e) => {
  if (e) {
    q.value = ''
    clear()
    Z.value = false
  }
})
async function Q() {
  if (editingKey.value) {
    J.value = true
    clear()
    Z.value = false
    try {
      await T.resetPassword(editingKey.value, q.value)
      q.value = ''
      Z.value = true
    } catch (e) {
      set(e)
    } finally {
      J.value = false
    }
  }
}
async function $() {
  if (await save()) await load()
}
async function Ge(e) {
  if (
    await confirm(
      t('users.deleteConfirm', {
        name: e.username,
      }),
    )
  )
    await remove(e.userId)
}
onMounted(async () => {
  await load()
  try {
    const e = await xe(positionApi)
    G.value = e
      .filter((e) => e.isActive)
      .map((e) => ({
        value: e.positionCode,
        label: `${e.positionName} (${e.deptName ?? e.deptCode})`,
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
      :columns="K"
      :rows="items"
      :row-key="e => e.userId"
      :loading="loading"
      :meta="meta"
      :sort="sort"
      @search="search"
      @page="load"
      @page-size="setPageSize"
      @sort="toggleSort"
      exportable
      :exporting="exporting"
      @export="exportAll(K, $event, t('users.title'))"
      v-model:query="query.q"
      v-model:field="query.field"
    >
      <template #toolbar>
        <BaseButton v-if="can(N, 'create')" :icon="IconPlus" icon-only-mobile @click="openCreate">{{ t('users.add') }}</BaseButton>
      </template>
      <template #empty>{{ query.q ? t('table.noMatch') : t('users.empty') }}</template>
      <template #cell-username="{ row }">{{ row.username }}</template>
      <template #cell-name="{ row: t_5 }">
        {{ fullName(t_5) }} <span v-if="t_5.nickName" class="text-slate-400">({{ t_5.nickName }})</span>
      </template>
      <template #cell-empId="{ row: e }">
        <span class="text-slate-500">{{ e.empId ?? '—' }}</span>
      </template>
      <template #cell-position="{ row: e }">
        <span class="block">{{ e.positionName ?? e.positionCode }}</span>
        <span v-if="e.deptName" class="block text-xs text-slate-400">{{ e.deptName }}</span>
      </template>
      <template #cell-status="{ row: e }">
        <BaseStatusBadge :active="e.isActive" />
      </template>
      <template #cell-actions="{ row: t_6 }">
        <div class="flex items-center justify-end gap-0.5">
          <BaseIconButton
            v-if="can(N, 'edit') &amp;&amp; t_6.username !== P"
            :icon="IconPencil"
            :label="t('common.edit')"
            @click="openEdit(t_6.userId)"
          />
          <BaseIconButton
            v-if="can(N, 'delete') &amp;&amp; t_6.username !== P"
            :icon="IconTrash"
            :label="t('common.delete')"
            tone="danger"
            :disabled="t_6.userId === user?.userId"
            @click="Ge(t_6)"
          />
        </div>
      </template>
    </BaseDataTable>
    <BaseModal
      :title="editingKey ? t('users.edit') : t('users.add')"
      :busy="saving || J"
      size="lg"
      v-model="open"
    >
      <template #footer>
        <BaseButton variant="ghost" :disabled="saving" @click="open.value = false">{{ t('common.cancel') }}</BaseButton>
        <BaseButton type="submit" form="user-form" :loading="saving">{{ saving ? t('common.saving') : t('common.save') }}</BaseButton>
      </template>
      <template #default>
        <BaseSkeleton v-if="Ie" :fields="8" :columns="2" />
        <template v-else>
          <form id="user-form" class="grid gap-4 sm:grid-cols-2" @submit.prevent="$">
            <BaseAlert class="sm:col-span-2" :message="Le" :retryable="Re" :busy="saving" @retry="$" />
            <BaseInput
              :error="fieldErrors.username"
              :label="t('users.username')"
              :maxlength="50"
              autocomplete="off"
              :disabled="editingKey !== null"
              required
              v-model="form.username"
            />
            <BaseInput
              v-if="editingKey === null"
              :error="fieldErrors.password"
              :label="t('users.password')"
              :hint="t('users.passwordHint')"
              type="password"
              autocomplete="new-password"
              required
              v-model="form.password"
            />
            <BaseInput v-else :error="fieldErrors.empId" :label="t('users.empId')" :maxlength="50" v-model="form.empId" />
            <BaseInput
              :error="fieldErrors.firstName"
              :label="t('users.firstName')"
              :maxlength="100"
              v-model="form.firstName"
            />
            <BaseInput
              :error="fieldErrors.lastName"
              :label="t('users.lastName')"
              :maxlength="100"
              v-model="form.lastName"
            />
            <BaseInput
              :error="fieldErrors.nickName"
              :label="t('users.nickName')"
              :maxlength="50"
              v-model="form.nickName"
            />
            <BaseInput
              v-if="editingKey === null"
              :error="fieldErrors.empId"
              :label="t('users.empId')"
              :maxlength="50"
              v-model="form.empId"
            />
            <BaseSelect
              :error="fieldErrors.positionCode"
              :class="editingKey === null ? 'sm:col-span-2' : ''"
              :label="t('users.position')"
              :options="G"
              :placeholder="t('users.selectPosition')"
              required
              v-model="form.positionCode"
            />
            <BaseInput
              :error="fieldErrors.homePage"
              class="sm:col-span-2"
              :label="t('users.homePage')"
              :hint="t('users.homePageHint')"
              placeholder="/setting/user"
              :maxlength="50"
              v-model="form.homePage"
            />
            <BaseCheckbox
              class="sm:col-span-2"
              :label="t('common.active')"
              :disabled="editingKey !== null &amp;&amp; editingKey === user?.userId"
              v-model="form.isActive"
            />
          </form>
          <template v-if="editingKey === null"></template>
          <form v-else class="mt-6 space-y-3 border-t border-slate-200 pt-5 dark:border-slate-800" @submit.prevent="Q">
            <h3 class="flex items-center gap-2 text-sm font-semibold">
              <IconKey class="size-4 text-slate-400" aria-hidden="true" /> {{ t('users.resetPassword') }}</h3>
            <div class="flex flex-wrap items-end gap-2">
              <BaseInput
                :error="He.password"
                class="min-w-56 flex-1"
                :label="t('users.newPassword')"
                :hint="t('users.passwordHint')"
                type="password"
                autocomplete="new-password"
                required
                v-model="q"
              />
              <BaseButton type="submit" variant="secondary" class="mb-5" :loading="J">{{ t('users.resetPassword') }}</BaseButton>
            </div>
            <p v-if="Z" class="flex items-center gap-1.5 text-sm text-emerald-600 dark:text-emerald-400">
              <IconCheckCircle class="size-4" aria-hidden="true" /> {{ t('users.passwordChanged') }}</p>
            <BaseAlert :message="message" :retryable="Ue" :busy="J" @retry="Q" />
          </form>
        </template>
      </template>
    </BaseModal>
  </section>
</template>
