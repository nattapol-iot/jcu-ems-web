<script>
var w = {
  class: 'row',
  style: {
    gap: '6px',
  },
}
</script>

<script setup>
import { computed, ref } from 'vue'
import BaseExportMenu from '../base/BaseExportMenu.vue'
import BasePagination from '../base/BasePagination.vue'
import BmsSortTh from '../crud/BmsSortTh.vue'
import { useI18n } from '../../composables/useI18n.js'
import { usePager } from '../../composables/usePager.js'
import { buildExportTable, downloadExport } from '../../lib/export.js'
const props = defineProps({
  title: {},
  columns: {},
  rows: {},
  rowKey: {},
  select: {
    default: 'none',
  },
  selected: {
    default: () => [],
  },
  total: {
    default: void 0,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  emptyText: {
    default: '',
  },
  clickable: {
    type: Boolean,
    default: false,
  },
  rowClass: {
    type: Function,
    default: void 0,
  },
  defaultSort: {
    default: null,
  },
})
const emit = defineEmits(['update:selected', 'row'])
const H = emit
const { t } = useI18n()
const W = ref('')
const G = ref('')
const K = ref(props.defaultSort)
const q = (e, t_) => (e.text ? e.text(t_) : (t_[e.key] ?? ''))
const J = computed(() => props.columns.filter((e) => !e.plain))
const Y = computed(() => {
  const e = W.value.trim().toLowerCase()
  let t_2 = props.rows
  if (e) {
    const n = G.value ? J.value.filter((e) => e.key === G.value) : J.value
    t_2 = t_2.filter((t_3) => n.some((n) => String(q(n, t_3)).toLowerCase().includes(e)))
  }
  const n = K.value
  const r = n && props.columns.find((e) => e.key === n.key)
  if (n && r) {
    const e = n.order === 'asc' ? 1 : -1
    t_2 = [...t_2].sort((t_4, n) => {
      const i = r.sort ? r.sort(t_4) : q(r, t_4)
      const a = r.sort ? r.sort(n) : q(r, n)
      return (
        (typeof i == 'number' && typeof a == 'number'
          ? i - a
          : String(i).localeCompare(String(a), void 0, {
              numeric: true,
            })) * e
      )
    })
  }
  return t_2
})
const { meta, paged, setPage, setSize, page, pageSize } = usePager(Y, {
  resetOn: () => [W.value, G.value, K.value],
})
const Z = (e) => (page.value - 1) * pageSize.value + e + 1
function me(e) {
  const t_5 = K.value
  K.value =
    !t_5 || t_5.key !== e
      ? {
          key: e,
          order: 'asc',
        }
      : t_5.order === 'asc'
        ? {
            key: e,
            order: 'desc',
          }
        : null
}
const Q = computed(() => new Set(props.selected))
function $(e, t_6) {
  const n = props.rowKey(e)
  if (props.select === 'single') {
    H('update:selected', t_6 ? [n] : [])
  } else
    H(
      'update:selected',
      t_6 ? [...props.selected.filter((e) => e !== n), n] : props.selected.filter((e) => e !== n),
    )
}
function he(e) {
  if (props.clickable) H('row', e)
  if (props.select !== 'none') $(e, !Q.value.has(props.rowKey(e)))
}
function ge(e) {
  const t_7 = props.columns
    .filter((e) => !e.plain)
    .map((e) => ({
      key: e.key,
      label: e.label,
      exportValue: (t_8) => q(e, t_8),
    }))
  downloadExport(buildExportTable(props.title, t_7, Y.value), e)
}
</script>

<template>
  <div class="filters">
    <slot name="filters" />
    <div class="field">
      <label :for="`aot-q-${title}`">{{ t('table.search') }}</label>
      <div class="row" style="gap: 6px">
        <select v-model="G" class="select" :aria-label="t('acops.searchIn')">
          <option value>{{ t('acops.allColumns') }}</option>
          <option v-for="e in J" :key="e.key" :value="e.key">{{ e.label }}</option>
        </select>
        <input
          v-model="W"
          :id="`aot-q-${title}`"
          class="input w-56 max-w-full"
          :placeholder="t('acops.searchPh')"
          autocomplete="off"
        >
      </div>
    </div>
    <div class="right row wrap" style="gap: 8px">
      <slot name="actions" />
      <BaseExportMenu :disabled="!Y.length" @export="ge" />
    </div>
  </div>
  <slot name="above" />
  <div class="tbl-wrap" style="max-height: none">
    <table class="tbl ao-tbl" :aria-busy="loading &amp;&amp; !rows.length">
      <thead>
        <tr>
          <template v-if="select === 'none'"></template>
          <th v-else class="cb">
            <span class="sr-only">{{ t('acops.select') }}</span>
          </th>
          <template v-for="e in columns">
            <th v-if="e.plain" :class="{ num: e.num }">
              <span class="th">{{ e.label }}</span>
            </th>
            <BmsSortTh v-else :sort-key="e.key" :label="e.label" :sort="K" :numeric="e.num" @sort="me" />
          </template>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(e, n) in paged"
          :key="rowKey(e)"
          :class="[{ clickable: select !== 'none' || clickable, &quot;is-sel&quot;: Q.has(rowKey(e)) }, rowClass?.(e)]"
          :aria-selected="select === 'none' ? undefined : Q.has(rowKey(e))"
          :tabindex="clickable ? 0 : undefined"
          @click="he(e)"
          @keydown.enter.self="clickable &amp;&amp; H('row', e)"
        >
          <template v-if="select === 'none'"></template>
          <td v-else class="cb" @click.stop="">
            <input
              :type="select === 'single' ? 'radio' : 'checkbox'"
              :name="`aot-${title}`"
              :checked="Q.has(rowKey(e))"
              :aria-label="rowKey(e)"
              @change="$(e, $event.target.checked)"
            >
          </td>
          <td v-for="a in columns" :key="a.key" :class="[a.cls, { num: a.num }]">
            <slot :name="`cell-${a.key}`" :row="e" :index="Z(n) - 1">{{ a.key === '#' ? Z(n) : q(a, e) }}</slot>
          </td>
        </tr>
        <template v-if="loading &amp;&amp; !rows.length">
          <tr v-for="e in 6" :key="`sk${e}`" class="sk-row-tr" aria-hidden="true">
            <template v-if="select === 'none'"></template>
            <td v-else class="cb">
              <span class="skel sk-cell" style="width: 14px"></span>
            </td>
            <td v-for="(t_12, r) in columns" :key="t_12.key">
              <span
                class="skel sk-cell"
                :style="{ width: `${t_12.num ? 40 : [62, 78, 54, 86, 70][(e + r) % 5]}%`, marginLeft: t_12.num ? 'auto' : undefined }"
              ></span>
            </td>
          </tr>
        </template>
        <template v-else-if="Y.length"></template>
        <tr v-else>
          <td :colspan="columns.length + (select === 'none' ? 0 : 1)" class="muted">{{ emptyText || t('acops.empty') }}</td>
        </tr>
      </tbody>
    </table>
  </div>
  <BasePagination class="ao-pager" :meta="meta" @change="setPage" @page-size="setSize" />
  <div
    v-if="select === 'multi' || $slots.foot || total != null &amp;&amp; total !== rows.length"
    class="tbl-foot"
  >
    <template v-if="total != null &amp;&amp; total !== rows.length">{{ t('acops.foot', { n: Y.length, total: total }) }}</template>
    <template v-if="select === 'multi'">
      <template v-if="total != null &amp;&amp; total !== rows.length"> · </template>{{ t('acops.selectedN', { n: selected.length }) }}</template>
    <slot name="foot" />
  </div>
</template>
