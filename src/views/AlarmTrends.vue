<script setup>
import { computed, ref, nextTick } from 'vue'
import { useI18n } from '../composables/useI18n.js'
import { alarmDays, rankAlarms } from '../lib/alarmTrends.js'
import { N as plantDate } from '../lib/bms.js'

const props = defineProps({ rows: Array, at: String, message: Function, initialRange: Number })
const { t } = useI18n()
const range = ref(props.initialRange ?? 7)
const selected = ref(null)
const days = computed(() => alarmDays(props.rows, Date.parse(props.at), range.value))
const peak = computed(() => Math.max(1, ...days.value.map((d) => d.alarms.length)))
const active = computed(() => days.value.find((d) => d.date === selected.value))
const total = computed(() => days.value.flatMap((d) => d.alarms))
const filtered = computed(() => active.value?.alarms ?? total.value)
const ranking = computed(() => rankAlarms(filtered.value))
const scrollArea = ref(null)
async function changeRange(n) {
  focusKey.value = null
  range.value = n
  selected.value = null
  await nextTick()
  if (scrollArea.value) scrollArea.value.scrollLeft = scrollArea.value.scrollWidth
}
function dateLabel(date) {
  const { d, m } = plantDate(date)
  return d + '/' + m
}

const busiest = computed(() => days.value.find((d) => d.alarms.length === peak.value))
const focusKey = ref(null)
const focusIndex = computed(() =>
  Math.max(
    0,
    ranking.value.findIndex((r) => r.key === focusKey.value),
  ),
)
const focus = computed(() => ranking.value[focusIndex.value])
const curve = computed(() =>
  ranking.value
    .map((item, i) => [((i + 0.5) * 100) / ranking.value.length, 100 - item.cumulative * 100].join(','))
    .join(' '),
)
function selectDay(date) {
  selected.value = selected.value === date ? null : date
  focusKey.value = null
}
function percent(value) {
  return Math.round(value * 1000) / 10 + '%'
}
</script>
<template>
  <div v-if="at" class="trends">
    <div class="toolbar">
      <div class="period">
        <b
          >{{ dateLabel(days[0].date) }} – {{ dateLabel(days.at(-1).date) }} /
          {{ plantDate(days.at(-1).date).y }}</b
        >
        <span>{{ t('alarmCenter.trendsHint') }}</span>
      </div>
      <div class="seg">
        <button
          v-for="n in [7, 14, 30]"
          :key="n"
          type="button"
          :aria-pressed="range === n"
          @click="changeRange(n)"
        >
          {{ n }} {{ t('alarmCenter.daysRange') }}
        </button>
      </div>
    </div>
    <div class="charts">
      <section>
        <header>
          <h3>{{ t('alarmCenter.dailyCount') }}</h3>
          <small>{{ t('alarmCenter.pickDate') }}</small>
        </header>
        <div class="stats">
          <strong
            >{{ total.length }} <small>{{ t('alarmCenter.occurrences') }}</small></strong
          >
          <div>
            {{ t('alarmCenter.dayAverage') }}<b>{{ Math.round((total.length / range) * 10) / 10 }}</b>
          </div>
          <div>
            {{ t('alarmCenter.peakDay') }}<b>{{ busiest ? dateLabel(busiest.date) + ' · ' + peak : '—' }}</b>
          </div>
        </div>
        <div ref="scrollArea" class="scroll">
          <div class="plot" :style="{ minWidth: range * (range === 30 ? 16 : 30) + 'px' }">
            <button
              v-for="(day, index) in days"
              :title="dateLabel(day.date) + ' · ' + day.alarms.length"
              :key="day.date"
              type="button"
              :aria-pressed="day.date === selected"
              :class="{ peak: day === busiest }"
              :aria-label="
                dateLabel(day.date) + ' · ' + day.alarms.length + ' ' + t('alarmCenter.occurrences')
              "
              @click="selectDay(day.date)"
            >
              <b>{{ day.alarms.length }}</b>
              <i :style="{ height: (day.alarms.length / peak) * 108 + 'px' }"></i>
              <span :class="{ sparse: range === 30 }">{{
                range !== 30 || index % 5 === 4 || index === 0 ? dateLabel(day.date) : ''
              }}</span>
            </button>
          </div>
        </div>
      </section>
      <section>
        <header>
          <h3>
            Pareto <small>{{ active ? dateLabel(active.date) : t('alarmCenter.allDays') }}</small>
          </h3>
          <div class="legend">
            <span>{{ t('alarmCenter.occurrences') }}</span><span>{{ t('alarmCenter.cumulative') }}</span>
          </div>
        </header>
        <template v-if="focus">
          <div class="stats detail" aria-live="polite">
            <span class="position">#{{ focusIndex + 1 }}</span>
            <div>
              <b>{{ focus.row.deviceId }}</b><span>{{ message(focus.row) }}</span>
            </div>
            <div>
              <b>{{ focus.count }} {{ t('alarmCenter.occurrences') }}</b
              >{{ percent(focus.count / filtered.length) }}
            </div>
          </div>
          <div class="pareto">
            <div class="axis counts">
              <span>{{ ranking[0].count }}</span><span>{{
                ranking[0].count % 2 === 0 ? ranking[0].count / 2 : ''
              }}</span
              ><span>0</span>
            </div>
            <div class="axis"><span>100%</span><span>50%</span><span>0%</span></div>
            <div class="scroll">
              <div class="series" :style="{ minWidth: ranking.length * 26 + 'px' }">
                <button
                  v-for="(item, i) in ranking"
                  :key="item.key"
                  type="button"
                  :aria-pressed="i === focusIndex"
                  :aria-label="
                    item.row.deviceId +
                    ' ' +
                    message(item.row) +
                    ' · ' +
                    item.count +
                    ' · ' +
                    percent(item.cumulative)
                  "
                  @click="focusKey = item.key"
                >
                  <i :style="{ height: (item.count / ranking[0].count) * 128 + 'px' }"></i>
                  <span>{{ i + 1 }}</span>
                  <em :style="{ bottom: 27 + item.cumulative * 128 + 'px' }"></em>
                </button>
                <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <polyline :points="curve" vector-effect="non-scaling-stroke" />
                </svg>
              </div>
            </div>
          </div>
        </template>
        <div v-else class="no-data">{{ t('alarmCenter.noTrends') }}</div>
      </section>
    </div>
    <section class="ranking">
      <header class="rank-title">
        <h3>
          {{ t('alarmCenter.frequent') }}
          <small
            >{{ active ? dateLabel(active.date) : t('alarmCenter.allDays') }} ·
            {{ t('alarmCenter.trendTotal', { n: filtered.length }) }}</small
          >
        </h3>
        <button v-if="active" type="button" class="btn btn-sm" @click="selectDay(null)">
          {{ t('alarmCenter.allDays') }}
        </button>
      </header>
      <template v-if="ranking.length">
        <div class="rank labels">
          <span>{{ t('alarmCenter.rank') }}</span><span>Alarm</span><span></span
          ><span>{{ t('alarmCenter.occurrences') }}</span
          ><span>{{ t('alarmCenter.cumulative') }}</span>
        </div>
        <button
          v-for="(item, index) in ranking"
          :key="item.key"
          class="rank"
          type="button"
          :aria-pressed="index === focusIndex"
          @click="focusKey = item.key"
        >
          <span>{{ index + 1 }}</span>
          <span class="condition"
            ><strong>{{ item.row.deviceId }}</strong> {{ message(item.row) }}</span
          >
          <span class="meter"><i :style="{ width: (item.count / ranking[0].count) * 100 + '%' }"></i></span>
          <b>{{ item.count }}</b><span>{{ percent(item.cumulative) }}</span>
        </button>
      </template>
    </section>
  </div>
</template>
<style scoped>
.trends {
  container-type: inline-size;
  flex: 1;
  min-height: 0;
  overflow: auto;
  background: var(--surface-2);
  padding: 12px 16px 20px;
  font-variant-numeric: tabular-nums;
  --soft: color-mix(in srgb, var(--ch-1) 9%, var(--surface));
  --pale: color-mix(in srgb, var(--ch-1) 45%, var(--surface));
}
.toolbar,
header,
.period,
.stats,
.legend {
  display: flex;
  align-items: center;
  gap: 12px;
}
.toolbar,
header {
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px;
}
.toolbar {
  margin-bottom: 12px;
}
.period {
  flex-wrap: wrap;
  gap: 4px 14px;
}
small,
.period span,
.legend,
.stats div,
.labels {
  font-size: 12px;
  font-weight: 400;
  color: var(--text-2);
}
.charts {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
  margin-bottom: 14px;
}
section {
  border: 1px solid var(--border);
  border-radius: 12px;
  background: var(--surface);
  padding: 14px 16px;
  min-width: 0;
}
h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
}
h3 small {
  margin-left: 6px;
}
.stats {
  min-height: 66px;
  gap: clamp(14px, 2.5cqw, 44px);
}
.stats strong {
  font-size: 30px;
  color: var(--ch-1);
  line-height: 1.1;
}
.stats b {
  display: block;
  color: var(--text);
  font-size: 15px;
}
.stats:not(.detail) div {
  border-left: 1px solid var(--border);
  padding-left: 16px;
}
.detail {
  gap: 10px;
}
.detail div:first-of-type {
  min-width: 0;
  flex: 1;
}
.detail div span {
  display: block;
  overflow-wrap: anywhere;
}
.detail div:last-child {
  text-align: right;
  flex: none;
}
.position {
  display: grid;
  place-items: center;
  background: var(--soft);
  color: var(--accent);
  font-weight: 700;
  border-radius: 9px;
  min-width: 38px;
  height: 38px;
}
.legend span:before {
  content: '';
  display: inline-block;
  width: 10px;
  height: 10px;
  background: var(--ch-1);
  margin-right: 6px;
  border-radius: 2px;
}
.legend span + span:before {
  background: var(--ch-2);
  height: 3px;
  width: 15px;
  vertical-align: middle;
}
.scroll {
  overflow-x: auto;
  scrollbar-width: thin;
  min-width: 0;
}
.plot,
.series {
  display: flex;
  position: relative;
  height: 164px;
  background: repeating-linear-gradient(to top, var(--border) 0 1px, transparent 1px 32px) left bottom 26px /
    100% 129px no-repeat;
}
.plot button,
.series button {
  position: relative;
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: end;
  flex-direction: column;
  padding: 0;
  border: none;
  background: transparent;
  color: var(--text);
  font-size: 12px;
  border-radius: 6px;
}
.plot button:hover,
.series button:hover,
.plot button[aria-pressed='true'],
button.rank:hover,
button.rank[aria-pressed='true'] {
  background: var(--soft);
}
button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}
.plot i,
.series i {
  background: var(--pale);
  width: 57%;
  max-width: 42px;
  border-radius: 5px 5px 0 0;
  margin-top: 4px;
}
.plot .peak i,
.series [aria-pressed='true'] i,
.plot button:hover i {
  background: var(--ch-1);
}
.plot [aria-pressed='true'] i {
  background: var(--ch-1);
}
.plot span,
.series span {
  line-height: 27px;
  color: var(--text-2);
  font-size: 11px;
}
.series [aria-pressed='true'] span,
.plot [aria-pressed='true'] span {
  color: var(--accent);
  font-weight: 700;
}
.pareto {
  display: grid;
  grid-template-columns: 25px minmax(0, 1fr) 36px;
}
.axis {
  grid-area: 1/3;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  text-align: right;
  font-size: 11px;
  color: var(--text-2);
  height: 146px;
}
.series svg {
  position: absolute;
  pointer-events: none;
  bottom: 27px;
  left: 0;
  width: 100%;
  height: 128px;
  overflow: visible;
  stroke: var(--ch-2);
  fill: none;
  stroke-width: 2.5;
}
.series em {
  position: absolute;
  transform: translateY(50%);
  width: 8px;
  height: 8px;
  border: 2px solid var(--ch-2);
  background: var(--surface);
  border-radius: 50%;
  z-index: 1;
}
.no-data {
  display: grid;
  place-items: center;
  min-height: 200px;
  color: var(--text-2);
}
.ranking {
  padding: 0;
  overflow: hidden;
}
.rank-title {
  padding: 12px 16px;
}
.rank {
  display: grid;
  width: 100%;
  grid-template-columns: 52px minmax(0, 1.8fr) minmax(0, 1fr) 62px 96px;
  gap: 10px;
  align-items: center;
  text-align: left;
  border: 0;
  border-top: 1px solid var(--border);
  padding: 8px 16px;
  background: transparent;
  color: var(--text-2);
}
.labels {
  background: var(--surface-2);
}
.rank > :nth-last-child(-n + 2) {
  text-align: right;
}
.condition {
  overflow-wrap: anywhere;
}
.condition strong {
  display: inline-block;
  min-width: 80px;
  color: var(--text);
}
.meter,
.meter i {
  height: 7px;
  display: block;
  border-radius: 5px;
}
.meter {
  background: var(--surface-3);
}
.meter i {
  background: var(--ch-1);
}
@container (max-width:880px) {
  .charts {
    grid-template-columns: 1fr;
  }
}
@container (max-width:670px) {
  .rank {
    grid-template-columns: 36px 1fr 44px 66px;
    gap: 6px;
    font-size: 12px;
    padding: 8px;
  }
  .meter,
  .rank.labels > :nth-child(3) {
    display: none;
  }
  .condition strong {
    display: block;
  }
  section {
    padding: 12px;
  }
  .stats:not(.detail) div {
    padding-left: 8px;
  }
  .stats strong {
    font-size: 24px;
  }
  .stats strong small {
    display: block;
  }
}
@media (max-width: 720px) {
  .trends {
    padding: 8px;
    overflow: visible;
    flex: auto;
  }
}
.axis.counts {
  grid-area: 1/1;
  text-align: left;
}
.plot .sparse {
  height: 27px;
  width: 0;
  display: flex;
  justify-content: center;
  white-space: nowrap;
}
@media (pointer: coarse) {
  .plot button {
    min-width: 34px;
  }
  .plot {
    width: max-content;
    min-width: 100% !important;
  }
}
.plot button:first-child .sparse {
  justify-content: flex-start;
  width: 100%;
}
.plot button:last-child .sparse {
  justify-content: flex-end;
  width: 100%;
}
</style>
