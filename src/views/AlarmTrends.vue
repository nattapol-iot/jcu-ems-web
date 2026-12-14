<script setup>
import { computed, ref, nextTick } from 'vue'
import { useI18n } from '../composables/useI18n.js'
import { alarmDays, rankAlarms } from '../lib/alarmTrends.js'
import { N as plantDate } from '../lib/bms.js'

const props = defineProps({ rows: Array, at: String, message: Function })
const { t } = useI18n()
const range = ref(7)
const selected = ref(null)
const days = computed(() => alarmDays(props.rows, Date.parse(props.at), range.value))
const peak = computed(() => Math.max(1, ...days.value.map((d) => d.alarms.length)))
const active = computed(() => days.value.find((d) => d.date === selected.value))
const total = computed(() => days.value.flatMap((d) => d.alarms))
const filtered = computed(() => active.value?.alarms ?? total.value)
const ranking = computed(() => rankAlarms(filtered.value))
const scrollArea = ref(null)
async function changeRange(n) {
  range.value = n
  selected.value = null
  await nextTick()
  if (scrollArea.value) scrollArea.value.scrollLeft = scrollArea.value.scrollWidth
}
function dateLabel(date) {
  const { d, m } = plantDate(date)
  return d + '/' + m
}
</script>

<template>
  <div v-if="at" class="trends">
    <div class="head">
      <h3>
        {{ t('alarmCenter.dailyCount') }}
        <span
          >{{ dateLabel(days[0].date) }} – {{ dateLabel(days.at(-1).date) }} ·
          {{ t('alarmCenter.trendTotal', { n: total.length }) }}</span
        >
      </h3>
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
    <p>{{ t('alarmCenter.trendsHint') }}</p>
    <div ref="scrollArea" class="scroll">
      <div class="plot" :style="{ minWidth: range * 39 + 'px' }">
        <button
          v-for="day in days"
          :key="day.date"
          type="button"
          :aria-pressed="day.date === selected"
          :aria-label="dateLabel(day.date) + ' · ' + day.alarms.length + ' ' + t('alarmCenter.occurrences')"
          @click="selected = selected === day.date ? null : day.date"
        >
          <b>{{ day.alarms.length }}</b>
          <i :style="{ height: (day.alarms.length / peak) * 105 + 'px' }"></i>
          <span>{{ dateLabel(day.date) }}</span>
        </button>
      </div>
    </div>
    <div class="head rank-title">
      <h3>
        {{ t('alarmCenter.frequent') }}
        <span
          >{{ active ? dateLabel(active.date) : t('alarmCenter.allDays') }} ·
          {{ t('alarmCenter.trendTotal', { n: filtered.length }) }}</span
        >
      </h3>
      <button v-if="active" type="button" class="btn btn-sm" @click="selected = null">
        {{ t('alarmCenter.allDays') }}
      </button>
    </div>
    <div v-if="!ranking.length" class="empty">{{ t('alarmCenter.noTrends') }}</div>
    <template v-else>
      <div class="rank labels">
        <span>#</span><span>Alarm</span><span></span><span>{{ t('alarmCenter.occurrences') }}</span
        ><span>{{ t('alarmCenter.cumulative') }}</span>
      </div>
      <div v-for="(item, index) in ranking" :key="item.key" class="rank">
        <span>{{ index + 1 }}</span>
        <div>
          <b>{{ item.row.deviceId }}</b> {{ message(item.row) }}
        </div>
        <div class="meter"><i :style="{ width: (item.count / ranking[0].count) * 100 + '%' }"></i></div>
        <b>{{ item.count }}</b>
        <span>{{ Math.round(item.cumulative * 1000) / 10 }}%</span>
      </div>
    </template>
  </div>
</template>

<style scoped>
.trends {
  padding: 16px 20px;
  overflow: auto;
  min-height: 0;
  font-variant-numeric: tabular-nums;
  flex: 1;
}
.head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}
h3 {
  font-size: 16px;
  margin: 0;
}
h3 span,
p,
.labels,
.plot span,
.rank > span {
  font-size: 12px;
  color: var(--text-3);
  font-weight: 500;
}
h3 span {
  margin-left: 8px;
}
p {
  margin: 5px 0;
}
.scroll {
  overflow-x: auto;
}
.plot {
  display: flex;
  background: linear-gradient(var(--border), var(--border)) bottom 26px left / 100% 1px no-repeat;
}
.plot button {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: end;
  flex-direction: column;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  height: 163px;
  border-radius: 6px;
}
.plot button:hover,
.plot button[aria-pressed='true'] {
  background: var(--surface-3);
}
.plot i {
  background: var(--accent);
  width: 55%;
  max-width: 48px;
  border-radius: 4px 4px 0 0;
  margin-top: 3px;
}
.plot button[aria-pressed='true'] i {
  background: #0d9488;
}
.plot span {
  line-height: 26px;
}
.rank-title {
  margin: 18px 0 8px;
}
.rank {
  display: grid;
  grid-template-columns: 24px minmax(0, 1.25fr) minmax(0, 1fr) 64px 96px;
  gap: 10px;
  align-items: center;
  border-bottom: 1px solid var(--border);
  padding: 8px 0;
}
.rank > :nth-last-child(-n + 2) {
  text-align: right;
}
.rank div {
  overflow-wrap: anywhere;
}
.meter,
.meter i {
  height: 10px;
  display: block;
  border-radius: 4px;
}
.meter {
  background: var(--surface-3);
}
.meter i {
  background: #0d9488;
}
@media (max-width: 720px) {
  .trends {
    padding: 12px;
    overflow: visible;
    flex: auto;
  }
  .rank {
    grid-template-columns: 18px 1fr 44px 70px;
    gap: 5px;
    font-size: 12px;
  }
  .rank > :nth-child(3) {
    grid-column: 2/5;
    grid-row: 2;
  }
  .rank.labels > :nth-child(3) {
    display: none;
  }
}
</style>
