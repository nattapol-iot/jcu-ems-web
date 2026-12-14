<script setup>
import { computed, ref } from 'vue'
import BmsChart from '../components/bms/BmsChart.vue'
import BmsRangeBar from '../components/bms/BmsRangeBar.vue'
import BmsSkeleton from '../components/bms/BmsSkeleton.vue'
import BaseExportMenu from '../components/base/BaseExportMenu.vue'
import BasePagination from '../components/base/BasePagination.vue'
import { useI18n } from '../composables/useI18n.js'
import { usePager } from '../composables/usePager.js'
import { downloadExport, buildExportTable } from '../lib/export.js'
import { useBmsDataStore } from '../stores/bmsData.js'
import { te as profiles, ue as minute, V as date, W as time } from '../lib/bms.js'
import { alignTemperatures, temperatureRows, temperatureStats } from '../lib/acTemperature.js'

const props = defineProps({
  state: Object,
  units: Array,
  presets: Array,
  now: Number,
  supported: Boolean,
  spec: Object,
  stepMinutes: Number,
})
const { t } = useI18n()
const state = props.state
const data = useBmsDataStore()
const extras = ref([])
const comparing = computed(() => extras.value.length > 0)
const ids = computed(() => [state.trend, ...extras.value])
const available = computed(() =>
  props.units.filter(
    (unit) => !ids.value.includes(unit.id) && profiles[unit.profile].roomTemp.read !== false,
  ),
)
function addUnit(event) {
  const id = event.target.value
  if (extras.value.length < 3 && available.value.some((unit) => unit.id === id)) extras.value.push(id)
  event.target.value = ''
}
const comparison = computed(() => {
  if (!comparing.value || !props.spec) return null
  const { from, to, series } = props.spec
  const channels = ids.value.map((id, index) => ({
    name: id,
    unit: '°C',
    color: 'var(--ch-' + (index + 1) + ')',
    points: index === 0 ? series[0].points : data.hist(id, 'roomTemp', from, to, props.stepMinutes * minute),
  }))
  if (channels.some((channel) => !channel.points)) return null
  const aligned = alignTemperatures(channels)
  const timeline = aligned[0].points
  const samples = timeline
    .map(({ t }, index) => {
      const row = { time: date(t) + ' ' + time(t) }
      for (const channel of aligned) row[channel.name] = channel.points[index].v
      return row
    })
    .reverse()
  const gapPoints = timeline.map(({ t }, i) => ({
    t,
    v: aligned.some((s) => s.points[i].v != null) ? 1 : null,
  }))
  return {
    samples,
    chart: {
      ...props.spec,
      area: false,
      series: aligned,
      gapPoints,
      key: 'compare-' + props.spec.key + '-' + extras.value.join('-'),
      aria: t('hvac.roomHistory') + ' ' + ids.value.join(', '),
    },
  }
})
const chart = computed(() => (comparing.value ? comparison.value?.chart : singleChart.value))
const singleChart = computed(
  () =>
    props.spec && { ...props.spec, key: 'history-' + props.spec.key, series: props.spec.series.slice(0, 2) },
)
const rows = computed(() =>
  comparing.value
    ? (comparison.value?.samples ?? [])
    : props.spec
      ? temperatureRows(...props.spec.series.map((s) => s.points))
      : [],
)
const stats = computed(() =>
  comparing.value ? chart.value?.series.some((s) => s.stats) : temperatureStats(rows.value),
)
const pager = usePager(rows, {
  resetOn: () => [ids.value, state.preset, state.dFrom, state.dTo, state.tFrom, state.tTo],
})
const powerLabel = (v) => (v == null ? '—' : t(v ? 'hvac.f.on' : 'hvac.f.off'))
const value = (v) => (Number.isFinite(v) ? v.toFixed(1) : '—')
const columns = computed(() =>
  comparing.value
    ? [{ key: 'time', label: t('hvac.time') }, ...ids.value.map((id) => ({ key: id, label: id + ' °C' }))]
    : [
        { key: 'time', label: t('hvac.time') },
        { key: 'room', label: t('hvac.roomHistory') + ' °C' },
        { key: 'target', label: t('hvac.target') + ' °C' },
        { key: 'delta', label: t('hvac.difference') + ' °C' },
        { key: 'power', label: t('hvac.state'), exportValue: (r) => powerLabel(r.power) },
      ],
)
function save(format) {
  downloadExport(
    buildExportTable(ids.value.join('_') + ' - ' + t('hvac.history'), columns.value, rows.value),
    format,
  )
}
</script>
<template>
  <div class="temperature">
    <section class="card controls">
      <select v-model="state.trend" class="select" :aria-label="t('hvac.pickUnit')">
        <option
          v-for="unit in units"
          :key="unit.id"
          :value="unit.id"
          :disabled="
            extras.includes(unit.id) || (comparing && profiles[unit.profile].roomTemp.read === false)
          "
        >
          {{ unit.id }} — {{ unit.name }}
        </option>
      </select>
      <select
        v-if="supported"
        class="select compare-add"
        :aria-label="t('hvac.addCompare')"
        :disabled="ids.length >= 4"
        @change="addUnit"
      >
        <option value="" disabled selected>＋ {{ t('hvac.addCompare') }} ({{ ids.length }}/4)</option>
        <option v-for="unit in available" :key="unit.id" :value="unit.id">
          {{ unit.id }} — {{ unit.name }}
        </option>
      </select>
      <button type="button" class="btn btn-sm single" v-if="comparing" @click="extras = []">
        {{ t('hvac.singleUnit') }}
      </button>
      <small v-else-if="supported">{{ t('hvac.compareLimit') }}</small>
      <div v-if="comparing" class="chips-row">
        <button
          type="button"
          class="btn btn-sm"
          v-for="id in extras"
          :key="id"
          :aria-label="t('hvac.removeUnit') + ' ' + id"
          @click="extras = extras.filter((x) => x !== id)"
        >
          {{ id }} · {{ units.find((unit) => unit.id === id)?.name }} ×
        </button>
      </div>
      <BmsRangeBar :state="state" :presets="presets" mode="clock" :now="now" />
    </section>
    <div v-if="!supported" class="card empty">{{ state.trend }} · {{ t('hvac.unsupported') }}</div>
    <BmsSkeleton v-else-if="!chart" layout="chart" :height="320" />
    <div v-else-if="!stats" class="card empty">{{ t('chart.noData') }}</div>
    <template v-else>
      <section class="card trend-panel">
        <div v-if="comparing" class="comparison">
          <div v-for="channel in chart.series" :key="channel.name" :style="{ '--series': channel.color }">
            <b>{{ channel.name }}</b>
            <template v-if="channel.stats">
              <strong>{{ value(channel.stats.mean) }} °C</strong> <small>{{ t('hvac.kpi.avg') }}</small>
              <div class="limits">
                {{ t('hvac.minimum') }} {{ value(channel.stats.min.room) }}° · {{ t('hvac.maximum') }}
                {{ value(channel.stats.max.room) }}°
              </div>
              <small>{{ t('hvac.valid') }} {{ channel.stats.count }} / {{ rows.length }}</small>
            </template>
            <span v-else>{{ t('chart.noData') }}</span>
          </div>
        </div>
        <div v-else class="metrics">
          <div>
            <span>{{ t('hvac.kpi.avg') }}</span><strong>{{ value(stats.mean) }} <small>°C</small></strong>
          </div>
          <div v-for="key in ['min', 'max']" :key="key">
            <span>{{ t(key === 'min' ? 'hvac.minimum' : 'hvac.maximum') }}</span>
            <strong>{{ value(stats[key].room) }} <small>°C</small></strong>
            <small>{{ stats[key].time }}</small>
          </div>
          <div>
            <span>{{ t('hvac.valid') }}</span><strong
              >{{ stats.count }} <small>/ {{ rows.length }}</small></strong
            ><small>{{ t('hvac.interval', { n: stepMinutes }) }}</small>
          </div>
        </div>
        <div v-if="comparing" class="plot-head">
          <b>{{ t('hvac.roomHistory') }} (°C) · {{ t('hvac.interval', { n: stepMinutes }) }}</b>
          <small>{{ t('hvac.dragZoom') }}</small>
        </div>
        <div v-else class="plot-head">
          <b>{{ state.trend }}</b>
          <span class="room">{{ t('hvac.roomHistory') }}</span>
          <span class="sp-line">{{ t('hvac.target') }}</span>
          <small>{{ t('hvac.dragZoom') }}</small>
        </div>
        <BmsChart :spec="chart" :height="280" />
        <small class="note-text">{{ t('hvac.calculation') }}</small>
      </section>
      <section class="card records">
        <div class="card-h">
          <h2>{{ t('hvac.readings') }}</h2>
          <div class="right"><BaseExportMenu @export="save" /></div>
        </div>
        <div class="readings">
          <table class="tbl">
            <thead>
              <tr>
                <th v-for="col in columns" :key="col.key">{{ col.label }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in pager.paged.value" :key="row.time">
                <td>{{ row.time }}</td>
                <template v-if="comparing"
                  ><td v-for="id in ids" :key="id">{{ value(row[id]) }}</td></template
                >
                <template v-else>
                  <td>
                    <b>{{ value(row.room) }}</b>
                  </td>
                  <td>{{ value(row.target) }}</td>
                  <td>{{ row.delta > 0 ? '+' : '' }}{{ value(row.delta) }}</td>
                  <td>{{ powerLabel(row.power) }}</td></template
                >
              </tr>
            </tbody>
          </table>
        </div>
        <BasePagination :meta="pager.meta.value" @change="pager.setPage" @page-size="pager.setSize" />
      </section>
    </template>
  </div>
</template>
<style scoped>
.chips-row {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.chips-row button {
  white-space: normal;
  text-align: left;
  max-width: 100%;
  height: auto;
}
.controls .compare-add {
  color: var(--accent);
  font-weight: 600;
}
.comparison {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr));
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid var(--border);
}
.comparison > div {
  border-left: 4px solid var(--series);
  padding-left: 12px;
}
.comparison b {
  display: block;
  margin-bottom: 4px;
}
.comparison strong {
  font-size: 22px;
  margin-right: 6px;
}
.limits {
  font-size: 13px;
  margin-top: 4px;
}
@media (max-width: 600px) {
  .comparison {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
  .comparison > div {
    padding-left: 7px;
  }
  .comparison strong {
    font-size: 18px;
    display: block;
  }
  .limits {
    font-size: 12px;
  }
}

.temperature {
  flex: 1;
  min-height: 0;
  overflow: auto;
  font-variant-numeric: tabular-nums;
  padding: 0 2px 12px;
}
.temperature section + section {
  margin-top: 12px;
}
.controls,
.plot-head {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.controls {
  padding: 12px 16px;
  overflow: visible;
  position: relative;
  z-index: 2;
  margin-bottom: 12px;
}
.controls select {
  width: auto;
  max-width: 100%;
}
.controls :deep(.rg-bar) {
  min-width: 0;
  flex-wrap: wrap;
}
.controls :deep(.rg-presets),
.controls :deep(.rg-dates) {
  flex-wrap: wrap;
  max-width: 100%;
}
.trend-panel {
  padding: 0 16px 12px;
}
.metrics {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  padding: 16px 0;
  border-bottom: 1px solid var(--border);
  gap: 14px;
}
.metrics div {
  display: grid;
  align-content: start;
  padding-left: 18px;
  border-left: 1px solid var(--border);
}
.metrics div:first-child {
  padding-left: 2px;
  border: 0;
}
.metrics div:first-child strong,
.readings b {
  color: var(--ch-1);
}
.metrics span,
small {
  font-size: 12px;
  color: var(--text-2);
  font-weight: 500;
}
.metrics strong {
  font-size: 25px;
  line-height: 1.45;
}
.metrics strong small {
  font-size: 15px;
}
.plot-head {
  margin: 14px 0 5px;
  gap: 16px;
  font-size: 13px;
}
.plot-head small {
  margin-left: auto;
}
.plot-head span:before {
  content: '';
  display: inline-block;
  width: 20px;
  vertical-align: middle;
  margin-right: 6px;
  border-top: 3px solid var(--ch-1);
}
.plot-head .sp-line:before {
  border-top: 2px dashed var(--ch-4);
}
.readings {
  overflow: auto;
}
.readings :is(td, th) {
  white-space: nowrap;
  text-align: right;
}
.readings :is(td, th):first-child {
  text-align: left;
}
@media (max-width: 760px) {
  .temperature {
    overflow: visible;
    flex: auto;
    min-width: 0;
  }
  .metrics {
    grid-template-columns: repeat(2, 1fr);
  }
  .metrics div:nth-child(odd) {
    border: 0;
    padding-left: 2px;
  }
  .plot-head {
    gap: 8px;
  }
  .plot-head small {
    display: none;
  }
  .controls,
  .trend-panel {
    padding-inline: 10px;
  }
  .controls :deep(.rg-bar) {
    width: 100%;
  }
}
</style>
