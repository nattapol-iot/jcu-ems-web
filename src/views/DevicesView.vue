<script>
var st = ['title']
</script>

<script setup>
import { computed, ref, toRefs } from 'vue'
import BaseAlert from '../components/base/BaseAlert.vue'
import BaseExportMenu from '../components/base/BaseExportMenu.vue'
import BasePagination from '../components/base/BasePagination.vue'
import BmsQualityChip from '../components/bms/BmsQualityChip.vue'
import BmsSeverityChip from '../components/bms/BmsSeverityChip.vue'
import BmsSkeleton from '../components/bms/BmsSkeleton.vue'
import BmsStatusChip from '../components/bms/BmsStatusChip.vue'
import BmsValue from '../components/bms/BmsValue.vue'
import BmsSortTh from '../components/crud/BmsSortTh.vue'
import { IconClock, IconSearch_ as IconSearch } from '../components/icons.js'
import { useI18n } from '../composables/useI18n.js'
import { usePager } from '../composables/usePager.js'
import {
  Ee as ae,
  G as re,
  J as ue,
  K as y,
  Te as fe,
  _ as x,
  c as le,
  d as ce,
  fe as b,
  ge as de,
  h as me,
  q as ie,
  ve as oe,
  xe as pe,
  ye as se,
} from '../lib/bms.js'
import { ku as be } from '../lib/bmsStatus.js'
import { buildExportTable, downloadExport } from '../lib/export.js'
import { useBms, useBmsUiStore } from '../stores/bms.js'
const { t } = useI18n()
const { model, snapshot, error, retryable, store, bt: I, tk, floorName, areaName } = useBms()
const B = useBmsUiStore()
const { q: V, type, floor, area, status, via } = toRefs(B.eq)
const q = ref({
  key: 'id',
  order: 'asc',
})
const vt = computed(() =>
  de.map((e) => ({
    value: e,
    label: tk(`bms.system.${e}`),
  })),
)
const yt = computed(() =>
  le.map((e) => ({
    value: e.id,
    label: e.name,
  })),
)
const bt = computed(() =>
  ce
    .filter((e) => !floor.value || e.floorId === floor.value)
    .map((e) => ({
      value: e.id,
      label: `${floorName(e.floorId)} · ${e.name}`,
    })),
)
const xt = computed(() =>
  fe.map((e) => ({
    value: e,
    label: tk(`equipment.statusFilter.${e}`),
  })),
)
const St = computed(() =>
  me.map((e) => ({
    value: e.id,
    label: e.short,
  })),
)
const Ct = computed(() => {
  const e = model.value
  if (!e) return []
  const t_ = e.currentAlarms()
  return x.map((n) => ({
    d: n,
    st: e.state(n.id),
    r: snapshot.value?.devices[n.id],
    alarms: t_.filter((e) => e.deviceId === n.id),
  }))
})
const J = (e) => tk(se(e))
const Y = (e) => `${floorName(e.floorId)} · ${areaName(e.areaId)}`
const X = {
  id: (e) => e.d.id,
  name: (e) => e.d.name,
  type: (e) => J(e.d),
  loc: (e) => Y(e.d),
}
const Z = computed(() => {
  const e = V.value.trim().toLowerCase()
  const t_2 = Object.keys(X)
  const n = Ct.value.filter(
    ({ d, st: r, r: i }) =>
      (!type.value || oe(d) === type.value) &&
      (!via.value || ue(d.via).some((e) => e.id === via.value)) &&
      (!floor.value || d.floorId === floor.value) &&
      (!area.value || d.areaId === area.value) &&
      ae(status.value, r.status, i?.quality) &&
      (!e ||
        t_2.some((t_3) =>
          X[t_3]?.({
            d,
            st: r,
            r: i,
            alarms: [],
          })
            .toLowerCase()
            .includes(e),
        )),
  )
  const r = q.value
  if (!r) return n
  const i = {
    id: (e) => e.d.id,
    name: (e) => e.d.name,
    type: (e) => e.d.type,
    loc: (e) => e.d.floorId + areaName(e.d.areaId),
    value: (e) =>
      typeof e.st.value == 'number'
        ? e.st.value
        : e.st.value === true
          ? 1
          : e.st.value === false
            ? 0
            : -1000000000,
    status: (e) => pe[e.st.status],
    alarm: (e) => e.alarms.length,
    updated: (e) => y(e.r?.lastUpdated) ?? 0,
  }[r.key]
  if (!i) return n
  const a = r.order === 'asc' ? 1 : -1
  return [...n].sort((e, t_4) => {
    const n = i(e)
    const r = i(t_4)
    return (n > r ? 1 : n < r ? -1 : 0) * a
  })
})
function Q(e) {
  const t_5 = q.value
  q.value =
    t_5?.key === e
      ? t_5.order === 'asc'
        ? {
            key: e,
            order: 'desc',
          }
        : null
      : {
          key: e,
          order: ['status', 'alarm', 'updated'].includes(e) ? 'desc' : 'asc',
        }
}
const wt = computed(() => !!(V.value || type.value || floor.value || area.value || status.value || via.value))
function $() {
  V.value = ''
  type.value = ''
  floor.value = ''
  area.value = ''
  status.value = ''
  via.value = ''
}
const Tt = (e) => tk(`bms.status.${e.st.status}`)
const Et = (e) =>
  e.st.valueText === '—'
    ? ''
    : `${e.st.current ? e.st.valueText : (e.st.lastValueText ?? e.st.valueText)} ${e.st.unit}`.trim()
const Dt = computed(() => [
  {
    key: 'id',
    label: t('equipment.col.tag'),
    sortable: true,
    searchable: true,
    primary: true,
    exportValue: (e) => e.d.id,
  },
  {
    key: 'name',
    label: t('equipment.col.name'),
    sortable: true,
    searchable: true,
    cardTitle: true,
    nowrap: false,
    exportValue: (e) => e.d.name,
  },
  {
    key: 'type',
    label: t('equipment.col.type'),
    sortable: true,
    searchable: true,
    exportValue: (e) => J(e.d),
  },
  {
    key: 'loc',
    label: t('equipment.col.location'),
    sortable: true,
    searchable: true,
    secondary: true,
    exportValue: (e) => Y(e.d),
  },
  {
    key: 'value',
    label: t('equipment.col.value'),
    sortable: true,
    exportValue: Et,
  },
  {
    key: 'status',
    label: t('equipment.col.status'),
    sortable: true,
    exportValue: Tt,
  },
  {
    key: 'quality',
    label: t('equipment.col.quality'),
    secondary: true,
    exportValue: (e) => tk(`bms.quality.${e.r?.quality ?? 'unknown'}`),
  },
  {
    key: 'alarm',
    label: t('equipment.col.alarm'),
    sortable: true,
    exportValue: (e) => e.alarms.map((e) => tk(`bms.severity.${e.severity}`)).join(', '),
  },
  {
    key: 'updated',
    label: t('equipment.col.updated'),
    sortable: true,
    secondary: true,
    exportValue: (e) => b(y(e.r?.lastUpdated)),
  },
])
function Ot(e) {
  downloadExport(buildExportTable(t('menu.equipment'), Dt.value, Z.value), e)
}
const { meta, paged, setPage, setSize } = usePager(Z, {
  resetOn: () => [V.value, type.value, floor.value, area.value, status.value, via.value, q.value],
})
</script>

<template>
  <div class="pg-fit">
    <BaseAlert
      v-if="error &amp;&amp; !snapshot"
      :message="error"
      :retryable="retryable"
      :keeps-input="false"
      class="mb-3"
      @retry="store.refresh()"
    />
    <div class="page-head">
      <div>
        <h1>{{ t('equipment.title', { n: Z.length }) }}</h1>
        <p>{{ t('equipment.sub', { n: x.length }) }} · {{ t('bms.timezone') }}</p>
      </div>
    </div>
    <section class="card fill fill-auto">
      <div class="filters">
        <div class="field">
          <label for="eq-q">{{ t('table.search') }}</label>
          <div class="input-icon">
            <IconSearch class="ic" aria-hidden="true" />
            <input v-model="V" id="eq-q" class="input" :placeholder="t('equipment.searchPlaceholder')" autocomplete="off">
          </div>
        </div>
        <div class="field">
          <label for="eq-type">{{ t('equipment.filter.type') }}</label>
          <select v-model="type" id="eq-type" class="select">
            <option value>{{ t('equipment.filter.allTypes') }}</option>
            <option v-for="e in vt" :key="e.value" :value="e.value">{{ e.label }}</option>
          </select>
        </div>
        <div class="field">
          <label for="eq-floor">{{ t('equipment.filter.floor') }}</label>
          <select v-model="floor" id="eq-floor" class="select" @change="area.value = ''">
            <option value>{{ t('equipment.filter.allFloors') }}</option>
            <option v-for="e in yt" :key="e.value" :value="e.value">{{ e.label }}</option>
          </select>
        </div>
        <div class="field">
          <label for="eq-area">{{ t('equipment.filter.area') }}</label>
          <select v-model="area" id="eq-area" class="select">
            <option value>{{ t('equipment.filter.allAreas') }}</option>
            <option v-for="e in bt" :key="e.value" :value="e.value">{{ e.label }}</option>
          </select>
        </div>
        <div class="field">
          <label for="eq-status">{{ t('equipment.filter.status') }}</label>
          <select v-model="status" id="eq-status" class="select">
            <option value>{{ t('equipment.filter.allStatus') }}</option>
            <option v-for="e in xt" :key="e.value" :value="e.value">{{ e.label }}</option>
          </select>
        </div>
        <div class="field">
          <label for="eq-via">{{ t('equipment.filter.via') }}</label>
          <select v-model="via" id="eq-via" class="select">
            <option value>{{ t('equipment.filter.allPaths') }}</option>
            <option v-for="e in St" :key="e.value" :value="e.value">{{ e.label }}</option>
          </select>
        </div>
        <button v-if="wt" type="button" class="btn btn-ghost" @click="$">{{ t('equipment.clearFilters') }}</button>
        <BaseExportMenu class="right" :disabled="!Z.length" @export="Ot" />
      </div>
      <div class="tbl-wrap">
        <table v-if="Z.length" class="tbl">
          <thead>
            <tr>
              <BmsSortTh sort-key="id" :label="t('equipment.col.tag')" :sort="q" @sort="Q" />
              <BmsSortTh sort-key="name" :label="t('equipment.col.name')" :sort="q" @sort="Q" />
              <BmsSortTh sort-key="type" :label="t('equipment.col.type')" :sort="q" @sort="Q" />
              <BmsSortTh sort-key="loc" :label="t('equipment.col.location')" :sort="q" @sort="Q" />
              <BmsSortTh sort-key="value" :label="t('equipment.col.value')" :sort="q" @sort="Q" />
              <BmsSortTh sort-key="status" :label="t('equipment.col.status')" :sort="q" @sort="Q" />
              <th>
                <span class="th">{{ t('equipment.col.quality') }}</span>
              </th>
              <BmsSortTh sort-key="alarm" :label="t('equipment.col.alarm')" :sort="q" @sort="Q" />
              <BmsSortTh sort-key="updated" :label="t('equipment.col.updated')" :sort="q" @sort="Q" />
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="t_8 in paged"
              :key="t_8.d.id"
              tabindex="0"
              class="clickable"
              :aria-label="`${t_8.d.id} ${t_8.d.name}`"
              @click="B.openFp(t_8.d.id)"
              @keydown.enter="B.openFp(t_8.d.id)"
            >
              <td class="tagcell">{{ t_8.d.id }}</td>
              <td>{{ t_8.d.name }}</td>
              <td class="whitespace-nowrap">
                <span class="inline-flex items-center gap-1.5">
                  <component :is="be(t_8.d)" class="size-3.5 text-(--text-3)" aria-hidden="true" />{{ J(t_8.d) }}</span>
              </td>
              <td class="whitespace-nowrap">{{ Y(t_8.d) }}</td>
              <td class="whitespace-nowrap">
                <template v-if="t_8.d.type === 'ac' &amp;&amp; t_8.r">
                  <BmsValue :state="t_8.st" no-tag />
                  <span class="small muted ml-1">SP {{ ie(t_8.r.values.setpoint, 1) }}°C · {{ tk(`bms.acMode.${t_8.r.values.mode ?? 'cool'}`) }}</span>
                </template>
                <template v-else-if="t_8.d.type === 'temp' &amp;&amp; t_8.st.rh != null">
                  <BmsValue :state="t_8.st" no-tag />
                  <span class="small muted ml-1">{{ t_8.st.rhText }} %RH</span>
                </template>
                <span v-else-if="t_8.d.type === 'fire_panel' || t_8.d.type === 'fire_zone'" :class="{ muted: t_8.st.status === 'unknown' }">{{ t_8.st.valueText }}</span>
                <BmsValue v-else :state="t_8.st" />
              </td>
              <td>
                <BmsStatusChip
                  :status="t_8.st.status"
                  :label="t_8.st.status === 'running' ? t('equipment.on') : undefined"
                  :title="I(t_8.st.detail)"
                />
                <template v-if="t_8.st.current"></template>
                <div v-else class="lastknown" :title="I(t_8.st.causeText)">
                  {{ t_8.st.lastStatus ? t('equipment.lastStatus', { status: tk(`bms.status.${t_8.st.lastStatus}`) }) : I(t_8.st.causeText) }}</div>
              </td>
              <td>
                <BmsQualityChip :quality="t_8.r?.quality" compact />
              </td>
              <td class="whitespace-nowrap">
                <template v-if="t_8.alarms.length">
                  <span v-for="t_9 in t_8.alarms" :key="t_9.id" class="mr-1 inline-flex items-center gap-1">
                    <BmsSeverityChip :severity="t_9.severity" />
                    <template v-if="t_9.acked"></template>
                    <span v-else class="small c-alarm">{{ t('alarmCenter.unacked') }}</span>
                  </span>
                </template>
                <span v-else class="muted small">—</span>
              </td>
              <td>
                <span
                  class="whitespace-nowrap"
                  :class="t_8.r?.quality === 'good' ? 'muted small' : 'lastknown'"
                  :title="b(y(t_8.r?.lastUpdated))"
                >
                  {{ re(y(t_8.r?.lastUpdated)) }}</span>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-else-if="snapshot" class="empty">
          <IconSearch class="ic" aria-hidden="true" />
          <b>{{ t('equipment.empty') }}</b>
          <span>{{ t('equipment.emptyHint') }}</span>
          <button type="button" class="btn" @click="$">{{ t('equipment.clearFilters') }}</button>
        </div>
        <BmsSkeleton v-else layout="table" :rows="12" :cols="8" />
      </div>
      <BasePagination v-if="Z.length" :meta="meta" @change="setPage" @page-size="setSize" />
      <div class="tbl-foot">
        {{ t('equipment.count', { n: Z.length, total: x.length }) }} · {{ t('bms.timezone') }} <span class="right inline-flex items-center gap-1">
          <IconClock class="size-3" aria-hidden="true" />{{ t('equipment.legend') }}</span>
      </div>
    </section>
  </div>
</template>
