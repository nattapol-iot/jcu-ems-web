<script setup>
import { computed } from 'vue'
import BmsChart from '../components/bms/BmsChart.vue'
import BmsRangeBar from '../components/bms/BmsRangeBar.vue'
import BmsSkeleton from '../components/bms/BmsSkeleton.vue'
import BaseExportMenu from '../components/base/BaseExportMenu.vue'
import BasePagination from '../components/base/BasePagination.vue'
import { useI18n } from '../composables/useI18n.js'
import { usePager } from '../composables/usePager.js'
import { downloadExport, buildExportTable } from '../lib/export.js'
import { temperatureRows, temperatureStats } from '../lib/acTemperature.js'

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
const chart = computed(
  () =>
    props.spec && { ...props.spec, key: 'history-' + props.spec.key, series: props.spec.series.slice(0, 2) },
)
const rows = computed(() => (props.spec ? temperatureRows(...props.spec.series.map((s) => s.points)) : []))
const stats = computed(() => temperatureStats(rows.value))
const pager = usePager(rows, {
  resetOn: () => [state.trend, state.preset, state.dFrom, state.dTo, state.tFrom, state.tTo],
})
const powerLabel = (v) => (v == null ? '—' : t(v ? 'hvac.f.on' : 'hvac.f.off'))
const value = (v) => (Number.isFinite(v) ? v.toFixed(1) : '—')
const columns = computed(() => [
  { key: 'time', label: t('hvac.time') },
  { key: 'room', label: t('hvac.roomHistory') + ' °C' },
  { key: 'target', label: t('hvac.target') + ' °C' },
  { key: 'delta', label: t('hvac.difference') + ' °C' },
  { key: 'power', label: t('hvac.state'), exportValue: (r) => powerLabel(r.power) },
])
function save(format) {
  downloadExport(buildExportTable(state.trend + ' - ' + t('hvac.history'), columns.value, rows.value), format)
}
</script>
<template>
  <div class="temperature">
    <section class="card controls">
      <select v-model="state.trend" class="select" :aria-label="t('hvac.pickUnit')">
        <option v-for="unit in units" :key="unit.id" :value="unit.id">{{ unit.id }} — {{ unit.name }}</option>
      </select>
      <BmsRangeBar :state="state" :presets="presets" mode="clock" :now="now" />
    </section>
    <div v-if="!supported" class="card empty">{{ state.trend }} · {{ t('hvac.unsupported') }}</div>
    <BmsSkeleton v-else-if="!spec" layout="chart" :height="320" />
    <div v-else-if="!stats" class="card empty">{{ t('chart.noData') }}</div>
    <template v-else>
      <section class="card trend-panel">
        <div class="metrics">
          <div>
            <span>{{ t('hvac.kpi.avg') }}</span
            ><strong>{{ value(stats.mean) }} <small>°C</small></strong>
          </div>
          <div v-for="key in ['min', 'max']" :key="key">
            <span>{{ t(key === 'min' ? 'hvac.minimum' : 'hvac.maximum') }}</span>
            <strong>{{ value(stats[key].room) }} <small>°C</small></strong>
            <small>{{ stats[key].time }}</small>
          </div>
          <div>
            <span>{{ t('hvac.valid') }}</span
            ><strong
              >{{ stats.count }} <small>/ {{ rows.length }}</small></strong
            ><small>{{ t('hvac.interval', { n: stepMinutes }) }}</small>
          </div>
        </div>
        <div class="plot-head">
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
                <td>
                  <b>{{ value(row.room) }}</b>
                </td>
                <td>{{ value(row.target) }}</td>
                <td>{{ row.delta > 0 ? '+' : '' }}{{ value(row.delta) }}</td>
                <td>{{ powerLabel(row.power) }}</td>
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
