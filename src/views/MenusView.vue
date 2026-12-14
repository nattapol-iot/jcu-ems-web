<script>
var S = createLazyApi(() => import('../lib/menu.js').then((e) => e.mockMenuApi)),
  Te = {},
  mt = ['aria-expanded', 'aria-label', 'onClick'],
  C = 'menu'
</script>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { createLazyApi, errorMessage } from '../api/error.js'
import BaseAlert from '../components/base/BaseAlert.vue'
import BaseButton from '../components/base/BaseButton.vue'
import BaseModal from '../components/base/BaseModal.vue'
import BaseSelect from '../components/base/BaseSelect.vue'
import BaseIconButton from '../components/crud/BaseIconButton.vue'
import BaseSkeleton from '../components/crud/BaseSkeleton.vue'
import {
  IconChevronDown,
  IconChevronRight,
  IconChevronUp,
  IconEye,
  IconEyeOff,
  IconGrip,
  IconShield,
} from '../components/icons.js'
import { useCrudList } from '../composables/useCrudList.js'
import { useFormError } from '../composables/useFormError.js'
import { useI18n } from '../composables/useI18n.js'
import { useToast } from '../composables/useToast.js'
import { useViewport } from '../composables/useViewport.js'
import { uc as fe } from '../lib/bmsIcons.js'
import { usePermission } from '../stores/bms.js'
import { useSessionStore } from '../stores/session.js'
const { t, menuLabel } = useI18n()
const { can } = usePermission()
const Mt = useSessionStore()
const { items, loading, error, retryable, load } = useCrudList(S, 100)
const O = useToast()
async function k() {
  await load()
  await Mt.fetchMe()
}
const Ft = (e) => ({
  menuCode: e.menuCode,
  parentCode: e.parentCode,
  menuName: e.menuName,
  path: e.path ?? '',
  icon: e.icon ?? '',
  sortOrder: e.sortOrder,
  isActive: e.isActive,
})
const A = ref(new Set())
const j = (e) => items.value.some((t_) => t_.parentCode === e)
function It(e) {
  const t_2 = new Set(A.value)
  if (!t_2.delete(e)) t_2.add(e)
  A.value = t_2
}
const M = computed(() => items.value.filter((e) => !e.parentCode || !A.value.has(e.parentCode)))
const N = ref(null)
async function Lt(e) {
  N.value = e.menuCode
  try {
    await S.update(e.menuCode, {
      ...Ft(e),
      isActive: !e.isActive,
    })
    await k()
  } catch (e) {
    O.error(errorMessage(e))
  } finally {
    N.value = null
  }
}
const P = ref(null)
const F = ref(null)
const I = ref(false)
const L = ref(false)
const R = computed(() => can(C, 'edit') && !L.value)
const Rt = (e) => !!P.value && P.value.menuCode !== e.menuCode && P.value.parentCode === e.parentCode
function zt(e, t_3) {
  if (!I.value || !R.value) {
    t_3.preventDefault()
  } else {
    P.value = e
    F.value = null
    if (t_3.dataTransfer) {
      t_3.dataTransfer.effectAllowed = 'move'
      t_3.dataTransfer.setData('text/plain', e.menuCode)
    }
  }
}
function Bt(e, t_4) {
  if (!Rt(e)) return
  t_4.preventDefault()
  if (t_4.dataTransfer) t_4.dataTransfer.dropEffect = 'move'
  const n = t_4.currentTarget.getBoundingClientRect()
  F.value = {
    code: e.menuCode,
    after: t_4.clientY > n.top + n.height / 2,
  }
}
function Vt() {
  P.value = null
  F.value = null
  I.value = false
}
async function Ht(e) {
  const t_5 = P.value
  const n = F.value
  if ((Vt(), !t_5 || !n || t_5.parentCode !== e.parentCode)) return
  const r = items.value.filter((e) => e.parentCode === t_5.parentCode).map((e) => e.menuCode)
  const i = r.filter((e) => e !== t_5.menuCode)
  i.splice(i.indexOf(e.menuCode) + +!!n.after, 0, t_5.menuCode)
  if (i.join() !== r.join()) await Kt(t_5.parentCode, i)
}
const { isDesktop } = useViewport()
const Wt = (e) => items.value.filter((t_6) => t_6.parentCode === e.parentCode).map((e) => e.menuCode)
const z = (e, t_7) => {
  const n = Wt(e)
  const r = n.indexOf(e.menuCode) + t_7
  return r >= 0 && r < n.length
}
async function Gt(e, t_8) {
  if (!R.value || !z(e, t_8)) return
  const n = Wt(e)
  const r = n.indexOf(e.menuCode)
  n.splice(r, 1)
  n.splice(r + t_8, 0, e.menuCode)
  await Kt(e.parentCode, n)
}
async function Kt(e, t_9) {
  const n = items.value
  items.value = qt(n, e, t_9)
  L.value = true
  try {
    await S.reorder(e, t_9)
    await k()
  } catch (e) {
    items.value = n
    O.error(errorMessage(e))
  } finally {
    L.value = false
  }
}
function qt(e, t_10, n) {
  const r = new Map(e.map((e) => [e.menuCode, e]))
  const i = n.map((e, t_11) => ({
    ...r.get(e),
    sortOrder: (t_11 + 1) * 10,
  }))
  if (t_10 === null) return i.flatMap((t_12) => [t_12, ...e.filter((e) => e.parentCode === t_12.menuCode)])
  const a = e.findIndex((e) => e.parentCode === t_10)
  const o = e.filter((e, n) => n < a || e.parentCode !== t_10)
  o.splice(a, 0, ...i)
  return o
}
function Jt(e) {
  if (F.value?.code === e.menuCode)
    return {
      boxShadow: `${F.value.after ? 'inset 0 -2px 0 0' : 'inset 0 2px 0 0'} var(--color-brand-500)`,
    }
}
const Yt = {
  view: {
    canView: true,
    canCreate: false,
    canEdit: false,
    canDelete: false,
    canCheck: false,
    canApprove: false,
  },
  full: {
    canView: true,
    canCreate: true,
    canEdit: true,
    canDelete: true,
    canCheck: false,
    canApprove: false,
  },
  check: {
    canView: true,
    canCreate: true,
    canEdit: true,
    canDelete: true,
    canCheck: true,
    canApprove: false,
  },
  approve: {
    canView: true,
    canCreate: true,
    canEdit: true,
    canDelete: true,
    canCheck: false,
    canApprove: true,
  },
}
function Xt(e) {
  const t_13 = e.canView && e.canCreate && e.canEdit && e.canDelete
  return t_13 && !e.canCheck
    ? e.canApprove
      ? 'approve'
      : 'full'
    : t_13 && e.canCheck && !e.canApprove
      ? 'check'
      : e.canView && !e.canCreate && !e.canEdit && !e.canDelete && !e.canCheck && !e.canApprove
        ? 'view'
        : e.canView
          ? 'custom'
          : 'full'
}
const B = ref(false)
const V = ref(null)
const H = ref([])
const U = ref('selected')
const W = ref('full')
const G = ref(new Set())
const K = ref(false)
const q = ref(false)
const { message, retryable: Qt, set, clear } = useFormError()
const J = ref(false)
const Y = computed(() => can(C, 'edit'))
const tn = computed(() => [
  {
    value: 'all',
    label: t('menus.accessAll'),
  },
  {
    value: 'selected',
    label: t('menus.accessSelected'),
  },
])
const nn = computed(() => (V.value ? (Te[V.value.menuCode] ?? []) : []))
const X = computed(() => nn.value.includes('check'))
const rn = computed(() => nn.value.includes('approve'))
const an = computed(() => [
  {
    value: 'view',
    label: t('menus.levelView'),
  },
  {
    value: 'full',
    label: t('menus.levelFull'),
  },
  ...(X.value
    ? [
        {
          value: 'check',
          label: t('menus.levelCheck'),
        },
      ]
    : []),
  ...(rn.value
    ? [
        {
          value: 'approve',
          label: t('menus.levelApprove'),
        },
      ]
    : []),
])
const Z = computed(() => {
  const e = []
  for (let t_14 of H.value) {
    let n = e.find((e) => e.deptCode === t_14.deptCode)
    if (!n)
      e.push(
        (n = {
          deptCode: t_14.deptCode,
          deptName: t_14.deptName ?? t_14.deptCode,
          positions: [],
        }),
      )
    n.positions.push(t_14)
  }
  return e
})
const Q = (e) => e.length > 0 && e.every((e) => e.checked)
const on = (e) => e.some((e) => e.checked) && !Q(e)
function sn(e) {
  const t_15 = new Set(G.value)
  if (!t_15.delete(e)) t_15.add(e)
  G.value = t_15
}
function cn(e) {
  const t_16 = !Q(e)
  for (let n of e) n.checked = t_16
  J.value = false
}
async function ln(e) {
  V.value = e
  H.value = []
  clear()
  J.value = false
  B.value = true
  K.value = true
  try {
    un(await S.getPermissions(e.menuCode))
  } catch (e) {
    set(e, {
      retry: false,
    })
  } finally {
    K.value = false
  }
}
function un(e, t_17 = false) {
  H.value = e.map((e) => ({
    ...e,
    checked: e.canView,
    level: Xt(e),
  }))
  if (!t_17) {
    U.value = 'selected'
    W.value = 'full'
    G.value = new Set(Z.value.filter((e) => e.positions.some((e) => e.checked)).map((e) => e.deptCode))
  }
}
function dn(e, t_18) {
  return t_18 === 'custom'
    ? {
        canView: e.canView,
        canCreate: e.canCreate,
        canEdit: e.canEdit,
        canDelete: e.canDelete,
        canCheck: e.canCheck,
        canApprove: e.canApprove,
      }
    : Yt[t_18]
}
async function $() {
  if (V.value) {
    q.value = true
    clear()
    try {
      const e =
        U.value === 'all'
          ? H.value
              .filter((e) => e.isActive)
              .map((e) => ({
                positionCode: e.positionCode,
                ...dn(
                  e,
                  W.value === 'view' || W.value === 'check' || W.value === 'approve' ? W.value : 'full',
                ),
              }))
          : H.value
              .filter((e) => e.checked)
              .map((e) => ({
                positionCode: e.positionCode,
                ...dn(e, e.level),
              }))
      un(await S.setPermissions(V.value.menuCode, e), true)
      J.value = true
      await k()
    } catch (e) {
      set(e)
    } finally {
      q.value = false
    }
  }
}
onMounted(() => load())
</script>

<template>
  <section class="pg-fit space-y-5">
    <BaseAlert :message="error" :retryable="retryable" :busy="loading" :keeps-input="false" @retry="load()" />
    <div class="card fill fill-auto overflow-x-auto">
      <div class="mn-scroll scroll-y overflow-x-auto">
        <table class="w-full text-sm">
          <thead
            class="mn-head border-b border-(--border-strong) bg-(--surface-2) text-left text-xs font-medium uppercase tracking-[.04em] text-(--text-3)"
          >
            <tr>
              <th class="w-16 px-4 py-3 text-center max-sm:w-10 max-sm:px-2">{{ t('menus.no') }}</th>
              <th class="px-4 py-3 max-sm:px-2">{{ t('menus.name') }}</th>
              <th class="w-44 px-4 py-3 max-sm:hidden">{{ t('menus.access') }}</th>
              <th class="w-24 px-4 py-3 text-right max-sm:w-auto max-sm:px-2">{{ t('menus.manage') }}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 text-slate-700 dark:divide-white/[0.06] dark:text-slate-300">
            <template v-if="loading &amp;&amp; !items.length">
              <tr v-for="i in 5" :key="`skeleton-${i}`">
                <td class="px-4 py-3 text-center max-sm:px-2">
                  <span v-if="i === 1" class="sr-only">{{ t('table.loading') }}</span>
                  <BaseSkeleton class="mx-auto h-3.5 w-4" />
                </td>
                <td class="px-4 py-3 max-sm:px-2">
                  <div class="flex items-center gap-2" :style="{ paddingLeft: i === 2 || i === 3 ? '1.75rem' : '0' }">
                    <BaseSkeleton class="size-5 shrink-0" />
                    <BaseSkeleton class="h-3.5" :class="i % 2 ? 'w-28' : 'w-20'" />
                  </div>
                </td>
                <td class="px-4 py-3 max-sm:hidden">
                  <BaseSkeleton class="h-3 w-24" />
                </td>
                <td class="px-4 py-3 max-sm:px-2">
                  <div class="flex justify-end gap-2">
                    <BaseSkeleton class="size-6" />
                    <BaseSkeleton class="size-6" />
                  </div>
                </td>
              </tr>
            </template>
            <template v-else-if="M.length">
              <tr
                v-for="(i, f) in M"
                :key="i.menuCode"
                :draggable="R &amp;&amp; isDesktop"
                class="transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/40"
                :class="P?.menuCode === i.menuCode ? 'opacity-40' : i.isActive ? '' : 'opacity-55'"
                :style="Jt(i)"
                @dragstart="zt(i, $event)"
                @dragover="Bt(i, $event)"
                @drop.prevent="Ht(i)"
                @dragend="Vt"
              >
                <td class="px-4 py-3 text-center text-slate-500 tabular-nums max-sm:px-2">
                  <span v-if="can(C, 'edit') &amp;&amp; !isDesktop" class="inline-flex flex-col items-center">
                    <button
                      type="button"
                      class="rounded-md p-1 transition-colors hover:bg-slate-100 disabled:opacity-25 dark:hover:bg-slate-800"
                      :disabled="!R || !z(i, -1)"
                      :aria-label="t('menus.moveUp')"
                      :title="t('menus.moveUp')"
                      @click="Gt(i, -1)"
                    >
                      <IconChevronUp class="size-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      class="rounded-md p-1 transition-colors hover:bg-slate-100 disabled:opacity-25 dark:hover:bg-slate-800"
                      :disabled="!R || !z(i, 1)"
                      :aria-label="t('menus.moveDown')"
                      :title="t('menus.moveDown')"
                      @click="Gt(i, 1)"
                    >
                      <IconChevronDown class="size-4" aria-hidden="true" />
                    </button>
                  </span>
                  <span
                    v-else-if="R"
                    class="flex cursor-grab items-center justify-center gap-1.5 active:cursor-grabbing"
                    :title="t('menus.move')"
                    @mousedown="I = true"
                    @mouseup="I = false"
                  >
                    <IconGrip
                      class="size-3.5 shrink-0 text-slate-300 dark:text-slate-600"
                      :aria-label="t('menus.move')"
                      role="img"
                    /> {{ f + 1 }}</span>
                  <template v-else>{{ f + 1 }}</template>
                </td>
                <td class="px-4 py-3 max-sm:px-2">
                  <div class="flex items-center gap-2" :style="{ paddingLeft: i.parentCode ? '1.75rem' : '0' }">
                    <button
                      v-if="j(i.menuCode)"
                      type="button"
                      class="rounded p-0.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
                      :aria-expanded="!A.has(i.menuCode)"
                      :aria-label="t('menus.toggleChildren')"
                      @click="It(i.menuCode)"
                    >
                      <IconChevronDown
                        class="size-4 transition-transform"
                        :class="A.has(i.menuCode) ? '-rotate-90' : ''"
                        aria-hidden="true"
                      />
                    </button>
                    <span v-else class="size-5 shrink-0" aria-hidden="true"></span>
                    <component :is="fe(i.icon)" class="size-[1.05rem] shrink-0 text-slate-400" aria-hidden="true" />
                    <span class="font-medium">{{ menuLabel(i.menuCode, i.menuName) }}</span>
                    <template v-if="i.path"></template>
                    <span v-else class="rounded px-1.5 py-0.5 text-[0.6875rem] font-medium text-slate-400 ring-1 ring-slate-200 dark:ring-slate-700">{{ t('menus.group') }}</span>
                  </div>
                  <template v-if="j(i.menuCode)"></template>
                  <p
                    v-else
                    class="mt-0.5 text-xs sm:hidden"
                    :class="i.positionCount ? 'text-brand-600 dark:text-brand-400' : 'text-slate-400'"
                    :style="{ paddingLeft: i.parentCode ? '4.25rem' : '2.5rem' }"
                  >
                    {{ i.positionCount ? t('menus.positionCount', { count: i.positionCount }) : t('menus.noAccess') }}</p>
                </td>
                <td class="px-4 py-3 max-sm:hidden">
                  <span
                    class="text-xs font-medium"
                    :class="i.positionCount ? 'text-brand-600 dark:text-brand-400' : 'text-slate-400'"
                  >
                    {{ i.positionCount ? t('menus.positionCount', { count: i.positionCount }) : t('menus.noAccess') }}</span>
                </td>
                <td class="px-4 py-3 max-sm:px-2">
                  <div class="flex items-center justify-end gap-0.5">
                    <template v-if="j(i.menuCode)"></template>
                    <BaseIconButton v-else :icon="IconShield" :label="t('menus.permission')" @click="ln(i)" />
                    <BaseIconButton
                      v-if="can(C, 'edit')"
                      :icon="i.isActive ? IconEye : IconEyeOff"
                      :label="i.isActive ? t('menus.hide') : t('menus.show')"
                      :tone="i.isActive ? 'danger' : 'success'"
                      :disabled="N === i.menuCode"
                      @click="Lt(i)"
                    />
                  </div>
                </td>
              </tr>
            </template>
            <tr v-else>
              <td colspan="4" class="px-4 py-10 text-center text-slate-400">{{ t('menus.empty') }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
    <BaseModal :title="t('menus.permissionTitle')" :busy="q" :close-on-backdrop="!Y" v-model="B">
      <template #footer>
        <BaseButton variant="ghost" :disabled="q" @click="B = false">{{ t('common.close') }}</BaseButton>
        <BaseButton v-if="Y" :loading="q" :disabled="K" @click="$">{{ q ? t('common.saving') : t('common.save') }}</BaseButton>
      </template>
      <template #default>
        <div v-if="V" class="space-y-4">
          <div class="flex items-center justify-center gap-2 py-1">
            <component :is="fe(V.icon)" class="size-5 text-brand-600 dark:text-brand-400" aria-hidden="true" />
            <span class="text-base font-semibold">{{ menuLabel(V.menuCode, V.menuName) }}</span>
          </div>
          <BaseSelect
            :label="t('menus.accessRights')"
            :options="tn"
            :hint="U === 'all' ? t('menus.accessAllHint') : t('menus.accessSelectedHint')"
            :disabled="!Y || K"
            required
            @change="J = false"
            v-model="U"
          />
          <BaseSelect
            v-if="U === 'all'"
            :label="t('menus.level')"
            :options="an"
            :hint="t('menus.levelHint')"
            :disabled="!Y"
            required
            @change="J = false"
            v-model="W"
          />
          <div v-else class="overflow-hidden rounded-lg border border-slate-200 dark:border-white/[0.06]">
            <div
              class="border-b border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:border-white/[0.06] dark:bg-slate-800/50 dark:text-slate-400"
            >
              {{ t('menus.selectAuthority') }}</div>
            <div class="max-h-80 overflow-y-auto">
              <div v-if="K" role="status" aria-busy="true">
                <span class="sr-only">{{ t('table.loading') }}</span>
                <div
                  v-for="e in 4"
                  :key="e"
                  class="flex items-center gap-2 border-b border-slate-100 px-3 py-2.5 last:border-b-0 dark:border-white/[0.06]"
                >
                  <BaseSkeleton class="size-4 shrink-0" />
                  <BaseSkeleton class="h-3.5" :class="e % 2 ? 'w-32' : 'w-24'" />
                  <BaseSkeleton class="h-3 w-10" />
                  <BaseSkeleton class="ml-auto size-4" />
                </div>
              </div>
              <template v-else-if="Z.length">
                <div
                  v-for="n in Z"
                  :key="n.deptCode"
                  class="border-b border-slate-100 last:border-b-0 dark:border-white/[0.06]"
                >
                  <div class="flex items-center gap-2 px-3 py-2 hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <button
                      type="button"
                      class="rounded p-0.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
                      :aria-expanded="G.has(n.deptCode)"
                      :aria-label="t('menus.toggleChildren')"
                      @click="sn(n.deptCode)"
                    >
                      <IconChevronRight
                        class="size-4 transition-transform"
                        :class="G.has(n.deptCode) ? 'rotate-90' : ''"
                        aria-hidden="true"
                      />
                    </button>
                    <button type="button" class="flex min-w-0 flex-1 items-baseline gap-2 text-left" @click="sn(n.deptCode)">
                      <span class="truncate text-sm font-semibold text-brand-600 dark:text-brand-400">{{ n.deptName }}</span>
                      <span class="text-xs text-slate-400">{{ n.deptCode }}</span>
                    </button>
                    <input
                      type="checkbox"
                      class="size-4 cursor-pointer accent-brand-600 disabled:cursor-not-allowed max-sm:size-5"
                      :checked="Q(n.positions)"
                      :indeterminate="on(n.positions)"
                      :disabled="!Y"
                      :aria-label="n.deptName"
                      @change="cn(n.positions)"
                    >
                  </div>
                  <div v-if="G.has(n.deptCode)" class="pb-1">
                    <div
                      v-for="n in n.positions"
                      :key="n.positionCode"
                      class="flex items-center gap-2 py-1.5 pl-11 pr-3 hover:bg-slate-50 dark:hover:bg-slate-800/40"
                      :class="n.isActive ? '' : 'opacity-55'"
                    >
                      <span class="min-w-0 flex-1 truncate text-sm">
                        {{ n.positionName }} <span class="ml-1 text-xs text-slate-400">{{ n.positionCode }}</span>
                        <template v-if="n.isActive"></template>
                        <span v-else class="ml-1 text-xs text-slate-400">({{ t('menus.inactive') }})</span>
                      </span>
                      <select
                        v-if="n.checked"
                        v-model="n.level"
                        class="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs outline-none max-sm:py-1.5 max-sm:text-base focus:border-brand-500 disabled:cursor-not-allowed disabled:text-slate-400 dark:border-slate-700 dark:bg-slate-800"
                        :aria-label="`${n.positionName} ${t('menus.level')}`"
                        :disabled="!Y"
                        @change="J = false"
                      >
                        <option value="view">{{ t('menus.levelView') }}</option>
                        <option value="full">{{ t('menus.levelFull') }}</option>
                        <option v-if="X || n.level === 'check'" value="check">{{ t('menus.levelCheck') }}</option>
                        <option v-if="rn || n.level === 'approve'" value="approve">{{ t('menus.levelApprove') }}</option>
                        <option v-if="n.level === 'custom'" value="custom">{{ t('menus.levelCustom') }}</option>
                      </select>
                      <input
                        v-model="n.checked"
                        type="checkbox"
                        class="size-4 cursor-pointer accent-brand-600 disabled:cursor-not-allowed max-sm:size-5"
                        :disabled="!Y"
                        :aria-label="n.positionName"
                        @change="J = false"
                      >
                    </div>
                  </div>
                </div>
              </template>
              <p v-else class="px-3 py-8 text-center text-sm text-slate-400">{{ t('menus.noPositions') }}</p>
            </div>
            <p class="border-t border-slate-200 px-3 py-2 text-xs text-slate-400 dark:border-white/[0.06]">{{ t('menus.levelHint') }}</p>
          </div>
          <p v-if="J" class="text-sm text-emerald-600 dark:text-emerald-400">{{ t('menus.permissionSaved') }}</p>
          <BaseAlert :message="message" :retryable="Qt" :busy="q" @retry="$" />
        </div>
      </template>
    </BaseModal>
  </section>
</template>
