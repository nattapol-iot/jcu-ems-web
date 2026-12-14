<script>
var K = 100,
  q =
    'rounded-lg p-1.5 transition-colors hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent dark:hover:bg-slate-800',
  J =
    'min-w-8 rounded-lg px-2 py-1 tabular-nums transition-colors hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-slate-100',
  Y = 'bg-brand-600 !text-white hover:bg-brand-600 dark:hover:bg-brand-600',
  X =
    'rounded-lg border border-slate-200 bg-white py-1 text-sm text-slate-700 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
</script>

<script setup>
import { computed, ref, watch } from 'vue'
import { IconChevronLeft, IconChevronRight } from '../icons.js'
import { useI18n } from '../../composables/useI18n.js'
const props = defineProps({
  meta: {},
  pageSizes: {
    default: () => [10, 25, 50, 100],
  },
})
const emit = defineEmits(['change', 'pageSize'])
const f = emit
const { t } = useI18n()
const m = computed(() => Math.max(1, Math.ceil(props.meta.total / props.meta.pageSize)))
const h = computed(() => (props.meta.total === 0 ? 0 : (props.meta.page - 1) * props.meta.pageSize + 1))
const b = computed(() => Math.min(props.meta.page * props.meta.pageSize, props.meta.total))
const w = computed(() =>
  [...new Set([...props.pageSizes, props.meta.pageSize])]
    .filter((e) => e > 0 && e <= K)
    .sort((e, t_) => e - t_),
)
const T = computed(() => {
  const e = m.value
  const t_2 = props.meta.page
  if (e <= 7)
    return Array.from(
      {
        length: e,
      },
      (e, t_3) => t_3 + 1,
    )
  const n = Math.max(2, Math.min(t_2 - 1, e - 4))
  const r = Math.min(e - 1, Math.max(t_2 + 1, 5))
  const i = [1]
  if (n > 2) i.push(null)
  for (let e = n; e <= r; e++) i.push(e)
  if (r < e - 1) i.push(null)
  i.push(e)
  return i
})
function D(e) {
  const t_4 = Math.min(Math.max(1, Math.trunc(e)), m.value)
  if (t_4 !== props.meta.page) f('change', t_4)
}
const O = ref('')
watch(
  () => props.meta.page,
  () => (O.value = ''),
)
function A() {
  const e = Number(O.value)
  if (Number.isFinite(e) && e > 0) D(e)
  O.value = ''
}
</script>

<template>
  <div
    class="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-100 px-3 py-2.5 text-[0.8125rem] text-slate-500 2xl:px-4 dark:border-white/[0.06] dark:text-slate-400"
  >
    <p class="tabular-nums">{{ t('table.showing', { from: h, to: b, total: meta.total }) }}</p>
    <label class="flex items-center gap-2 max-sm:hidden">
      <span>{{ t('table.rowsPerPage') }}</span>
      <select :value="meta.pageSize" :class="[X, 'pl-2 pr-7']" @change="f('pageSize', Number($event.target.value))">
        <option v-for="e in w" :key="e" :value="e">{{ e }}</option>
      </select>
    </label>
    <nav class="ml-auto flex flex-wrap items-center gap-1" :aria-label="t('table.pagination')">
      <button
        type="button"
        :class="q"
        :disabled="meta.page <= 1"
        :aria-label="t('table.prev')"
        :title="t('table.prev')"
        @click="D(meta.page - 1)"
      >
        <IconChevronLeft class="size-4" aria-hidden="true" />
      </button>
      <template v-for="(r, o) in T">
        <span v-if="r === null" class="px-1 max-sm:hidden" aria-hidden="true">…</span>
        <button
          v-else
          type="button"
          class="max-sm:hidden"
          :class="[J, r === meta.page ? Y : '']"
          :aria-current="r === meta.page ? 'page' : undefined"
          :aria-label="t('table.page', { page: r })"
          @click="D(r)"
        >
          {{ r }}</button>
      </template>
      <span class="px-2 tabular-nums sm:hidden" aria-live="polite">{{ meta.page }} / {{ m }}</span>
      <button
        type="button"
        :class="q"
        :disabled="meta.page >= m"
        :aria-label="t('table.next')"
        :title="t('table.next')"
        @click="D(meta.page + 1)"
      >
        <IconChevronRight class="size-4" aria-hidden="true" />
      </button>
      <form class="ml-2 flex items-center gap-2 max-sm:hidden" @submit.prevent="A">
        <label class="flex items-center gap-2">
          <span>{{ t('table.goToPage') }}</span>
          <input
            v-model="O"
            type="number"
            inputmode="numeric"
            :min="1"
            :max="m"
            :placeholder="String(meta.page)"
            :class="[X, 'w-16 px-2 text-center tabular-nums']"
          >
        </label>
      </form>
    </nav>
  </div>
</template>
