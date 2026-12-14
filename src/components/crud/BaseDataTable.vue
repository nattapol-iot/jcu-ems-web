<script>
var z =
    'flex w-full items-center gap-2.5 px-4 py-2 text-left text-sm text-slate-600 transition-colors hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800',
  He = 5
</script>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import BaseButton from '../base/BaseButton.vue'
import BaseExportMenu from '../base/BaseExportMenu.vue'
import BasePagination from '../base/BasePagination.vue'
import BaseSkeleton from './BaseSkeleton.vue'
import {
  IconCheck,
  IconChevronDown,
  IconSearch_ as IconSearch,
  IconSort,
  IconSortAsc,
  IconSortDesc,
  IconX,
} from '../icons.js'
import { useI18n } from '../../composables/useI18n.js'
import { useViewport } from '../../composables/useViewport.js'
const props = defineProps({
  columns: {},
  rows: {},
  rowKey: {},
  loading: {
    type: Boolean,
    default: false,
  },
  meta: {},
  pageSizes: {},
  searchable: {
    type: Boolean,
    default: true,
  },
  sort: {
    default: null,
  },
  exportable: {
    type: Boolean,
    default: false,
  },
  exporting: {
    type: Boolean,
    default: false,
  },
})
const emit = defineEmits(['search', 'page', 'pageSize', 'sort', 'export'])
const k = emit
const query = defineModel('query', {
  default: '',
})
const field = defineModel('field', {
  default: '',
})
const { t } = useI18n()
const P = computed(() => props.columns.filter((e) => e.searchable && e.label))
const F = computed(() => P.value.find((e) => e.key === field.value) ?? null)
const I = computed(() =>
  F.value
    ? t('table.searchColumn', {
        column: F.value.label,
      })
    : t('table.search'),
)
const B = ref(false)
const searchRoot = ref(null)
const searchInput = ref(null)
function U(e) {
  B.value = false
  if (e !== field.value) {
    field.value = e
    if (query.value.trim()) k('search')
  }
  searchInput.value?.focus()
}
function W(e) {
  const t_ = e.target
  if (searchRoot.value && !searchRoot.value.contains(t_)) B.value = false
  if (sortRoot.value && !sortRoot.value.contains(t_)) Y.value = false
}
onMounted(() => document.addEventListener('click', W))
onBeforeUnmount(() => document.removeEventListener('click', W))
const { isMobile } = useViewport()
const K = computed(() => props.columns.find((e) => !e.label) ?? null)
const q = computed(() => props.columns.find((e) => e.cardTitle) ?? props.columns.find((e) => e.label) ?? null)
const Ue = computed(() => props.columns.filter((e) => e.label && e !== q.value))
const J = computed(() => props.columns.filter((e) => e.sortable && e.label))
const Y = ref(false)
const sortRoot = ref(null)
function Z(e, t_2) {
  return t_2?.key === e.key ? t_2.order : null
}
function We(e, t_3) {
  if (!e.sortable) return
  const n = Z(e, t_3)
  return n === 'asc' ? 'ascending' : n === 'desc' ? 'descending' : 'none'
}
function Q(e) {
  return e.align === 'right' ? 'text-right' : e.align === 'center' ? 'text-center' : 'text-left'
}
const $ = ['w-3/4', 'w-1/2', 'w-2/3', 'w-5/6', 'w-2/5']
function Ge(e, t_4) {
  return $[(e + t_4 * 2) % $.length]
}
</script>

<template>
  <div class="card overflow-hidden">
    <div class="flex items-center gap-2 border-b border-(--border) px-4 py-3 sm:flex-wrap sm:gap-3">
      <div class="order-last flex shrink-0 items-center gap-2 sm:order-none sm:flex-wrap">
        <slot name="toolbar" />
      </div>
      <div class="flex min-w-0 flex-1 items-center gap-2 sm:ml-auto sm:flex-none">
        <BaseExportMenu v-if="exportable" :loading="exporting" @export="k('export', $event)" />
        <div v-if="isMobile &amp;&amp; J.length" ref="sortRoot" class="relative shrink-0">
          <BaseButton
            variant="secondary"
            :icon="IconSort"
            icon-only-mobile
            :class="sort ? '!border-brand-500 !text-brand-600 dark:!text-brand-400' : ''"
            aria-haspopup="menu"
            :aria-expanded="Y"
            @click="Y = !Y"
            @keydown.esc="Y = false"
          >
            {{ t('table.sort') }}</BaseButton>
          <div
            v-if="Y"
            role="menu"
            class="absolute right-0 z-30 mt-1 w-52 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg dark:border-white/[0.06] dark:bg-slate-900"
          >
            <p class="px-4 pb-1 pt-1.5 text-xs font-medium text-slate-400">{{ t('table.sort') }}</p>
            <button
              v-for="n in J"
              :key="n.key"
              type="button"
              role="menuitem"
              :class="[z, Z(n, sort) ? 'font-medium !text-brand-600 dark:!text-brand-400' : '']"
              @click="k('sort', n.key)"
            >
              {{ n.label }} <IconSortAsc v-if="Z(n, sort) === 'asc'" class="ml-auto size-4" aria-hidden="true" />
              <IconSortDesc v-else-if="Z(n, sort) === 'desc'" class="ml-auto size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <form
          v-if="searchable"
          ref="searchRoot"
          class="relative min-w-0 flex-1 max-sm:order-first sm:w-72 sm:flex-none"
          role="search"
          @submit.prevent="k('search')"
        >
          <div
            class="flex min-h-9 items-center gap-1.5 rounded-md border border-(--input) bg-(--surface) py-0.5 pl-1.5 pr-3 shadow-[var(--shadow-1)] transition focus-within:outline-2 focus-within:outline-(--focus) max-sm:min-h-11"
          >
            <button
              v-if="P.length"
              type="button"
              class="flex shrink-0 items-center gap-0.5 rounded-md px-1.5 py-1 transition-colors"
              :class="B || field ? 'bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400' : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-700 dark:hover:text-slate-200'"
              :aria-label="t('table.searchIn')"
              :title="t('table.searchIn')"
              aria-haspopup="menu"
              :aria-expanded="B"
              @click="B = !B"
              @keydown.esc="B = false"
            >
              <IconSearch class="size-4" aria-hidden="true" />
              <IconChevronDown class="size-3" aria-hidden="true" />
            </button>
            <IconSearch v-else class="mx-1.5 size-4 shrink-0 text-slate-400" aria-hidden="true" />
            <span
              v-if="F"
              class="inline-flex max-w-[45%] shrink-0 items-center gap-1 rounded-md bg-brand-50 py-0.5 pl-2 pr-1 text-xs font-medium text-brand-700 dark:bg-brand-500/15 dark:text-brand-400"
            >
              <span class="truncate">{{ F.label }}</span>
              <button
                type="button"
                class="rounded p-0.5 transition-colors hover:bg-brand-100 dark:hover:bg-brand-500/25"
                :aria-label="t('table.allColumns')"
                :title="t('table.allColumns')"
                @click="U('')"
              >
                <IconX class="size-3" aria-hidden="true" />
              </button>
            </span>
            <input
              v-model="query"
              ref="searchInput"
              type="search"
              :placeholder="t('table.search')"
              :aria-label="I"
              class="min-w-0 flex-1 bg-transparent py-1 text-sm outline-none placeholder:text-slate-400 max-sm:text-base"
              @search="k('search')"
            >
          </div>
          <div
            v-if="B"
            role="menu"
            class="absolute left-0 z-30 mt-1 w-56 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg dark:border-white/[0.06] dark:bg-slate-900"
          >
            <p class="px-4 pb-1 pt-1.5 text-xs font-medium text-slate-400">{{ t('table.searchIn') }}</p>
            <button
              v-for="n in [{ key: '', label: t('table.allColumns') }, ...P]"
              :key="n.key"
              type="button"
              role="menuitemradio"
              :aria-checked="n.key === field"
              :class="[z, n.key === field ? 'font-medium !text-brand-600 dark:!text-brand-400' : '']"
              @click="U(n.key)"
            >
              {{ n.label }} <IconCheck v-if="n.key === field" class="ml-auto size-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </div>
    <ul
      v-if="isMobile"
      class="divide-y divide-(--border) transition-opacity"
      :class="loading &amp;&amp; rows.length ? 'pointer-events-none opacity-50' : ''"
      :aria-busy="loading"
    >
      <template v-if="loading &amp;&amp; rows.length === 0">
        <li v-for="n in 3" :key="`skeleton-${n}`" class="space-y-2.5 px-4 py-4">
          <span v-if="n === 1" class="sr-only">{{ t('table.loading') }}</span>
          <BaseSkeleton class="h-4 w-2/5" />
          <BaseSkeleton class="h-3 w-3/4" />
          <BaseSkeleton class="h-3 w-1/2" />
        </li>
      </template>
      <li v-else-if="rows.length === 0" class="px-4 py-12 text-center text-sm text-slate-400">
        <slot name="empty">{{ query ? t('table.noMatch') : t('table.empty') }}</slot>
      </li>
      <template v-else>
        <li v-for="e in rows" :key="rowKey(e)" class="px-4 py-3.5">
          <div class="flex items-start gap-2">
            <div v-if="q" class="min-w-0 flex-1 pt-0.5 text-[0.9375rem] font-semibold">
              <slot :name="`cell-${q.key}`" :row="e">{{ e[q.key] ?? '—' }}</slot>
            </div>
            <div v-if="K" class="-mr-2 -mt-1 shrink-0">
              <slot :name="`cell-${K.key}`" :row="e" />
            </div>
          </div>
          <dl class="mt-2 grid grid-cols-[minmax(0,7rem)_minmax(0,1fr)] gap-x-3 gap-y-1.5 text-sm">
            <template v-for="n in Ue">
              <dt class="truncate text-xs leading-5 text-slate-400">{{ n.label }}</dt>
              <dd class="min-w-0 break-words text-slate-700 dark:text-slate-300">
                <slot :name="`cell-${n.key}`" :row="e">{{ e[n.key] ?? '—' }}</slot>
              </dd>
            </template>
          </dl>
        </li>
      </template>
    </ul>
    <div v-else class="overflow-x-auto">
      <table class="w-full border-collapse text-[13px] text-(--text)">
        <thead>
          <tr class="border-b border-(--border-strong) bg-(--surface-2)">
            <th
              v-for="a in columns"
              :key="a.key"
              scope="col"
              class="whitespace-nowrap px-2.5 py-2 text-xs font-medium uppercase tracking-[.04em] text-(--text-3)"
              :class="[Q(a), a.secondary ? 'max-xl:hidden' : '']"
              :style="a.width ? { width: a.width } : undefined"
              :aria-sort="We(a, sort)"
            >
              <button
                v-if="a.sortable"
                type="button"
                class="group inline-flex items-center gap-1 uppercase tracking-[.04em] transition-colors hover:text-(--text)"
                :class="[a.align === 'right' ? 'flex-row-reverse' : '', Z(a, sort) ? 'text-(--accent)' : '']"
                :title="t('table.sort')"
                @click="k('sort', a.key)"
              >
                {{ a.label }} <IconSortAsc v-if="Z(a, sort) === 'asc'" class="size-3.5 text-brand-600 dark:text-brand-400" aria-hidden="true" />
                <IconSortDesc
                  v-else-if="Z(a, sort) === 'desc'"
                  class="size-3.5 text-brand-600 dark:text-brand-400"
                  aria-hidden="true"
                />
                <IconSort
                  v-else
                  class="size-3.5 opacity-0 transition-opacity group-hover:opacity-60 group-focus-visible:opacity-60"
                  aria-hidden="true"
                />
              </button>
              <template v-else>{{ a.label }}</template>
            </th>
          </tr>
        </thead>
        <tbody
          class="divide-y divide-(--border) transition-opacity"
          :class="loading &amp;&amp; rows.length ? 'pointer-events-none opacity-50' : ''"
          :aria-busy="loading"
        >
          <template v-if="loading &amp;&amp; rows.length === 0">
            <tr v-for="n in He" :key="`skeleton-${n}`">
              <td
                v-for="(r, a) in columns"
                :key="r.key"
                class="px-2.5 py-2 align-middle"
                :class="[Q(r), r.secondary ? 'max-xl:hidden' : '']"
              >
                <span v-if="n === 1 &amp;&amp; a === 0" class="sr-only">{{ t('table.loading') }}</span>
                <BaseSkeleton class="inline-block h-3.5 max-w-40 align-middle" :class="Ge(n, a)" />
              </td>
            </tr>
          </template>
          <tr v-else-if="rows.length === 0">
            <td :colspan="columns.length" class="px-4 py-12 text-center text-sm text-slate-400">
              <slot name="empty">{{ query ? t('table.noMatch') : t('table.empty') }}</slot>
            </td>
          </tr>
          <template v-else>
            <tr v-for="e in rows" :key="rowKey(e)" class="group/row transition-colors hover:bg-(--surface-2)">
              <td
                v-for="n in columns"
                :key="n.key"
                class="px-2.5 py-[7px] align-middle"
                :class="[Q(n), n.nowrap === false ? '' : 'whitespace-nowrap', n.secondary ? 'max-xl:hidden' : '', n.primary ? 'font-mono text-xs font-semibold text-(--text)' : 'text-(--text)']"
              >
                <slot :name="`cell-${n.key}`" :row="e">{{ e[n.key] ?? '—' }}</slot>
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
    <BasePagination
      v-if="meta"
      :meta="meta"
      :page-sizes="pageSizes"
      @change="k('page', $event)"
      @page-size="k('pageSize', $event)"
    />
  </div>
</template>
