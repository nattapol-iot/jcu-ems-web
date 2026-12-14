<script setup>
import { computed } from 'vue'
import BmsChart from './BmsChart.vue'
import BmsSkeleton from './BmsSkeleton.vue'
import { useI18n } from '../../composables/useI18n.js'
import { j as mn, ue as ln } from '../../lib/bms.js'
import { useBmsDataStore } from '../../stores/bmsData.js'
const props = defineProps({
  devId: {},
  series: {},
  thresholds: {
    default: () => [],
  },
  height: {
    default: 170,
  },
})
const { t } = useI18n()
const r = useBmsDataStore()
const i = computed(() => {
  const e = Date.now()
  const i = e - 24 * mn
  const a = props.series.map((n) => ({
    ...n,
    points: r.hist(props.devId, n.point, i, e, 10 * ln),
  }))
  return a.some((e) => !e.points)
    ? null
    : {
        kind: 'line',
        from: i,
        to: e,
        series: a.map((e) => ({
          ...e,
          points: e.points,
        })),
        thresholds: props.thresholds,
        aria: t('fp.trendAria', {
          id: props.devId,
        }),
        key: `fp-${props.devId}-${props.series.map((e) => e.point).join()}`,
      }
})
</script>

<template>
  <template v-if="i">
    <BmsChart :spec="i" :height="height" />
    <div class="chart-legend" style="margin-top: 4px">
      <span v-for="e in series" :key="e.point">
        <span class="sw" :style="{ background: e.color }"></span>{{ e.name }} ({{ e.unit }})</span>
      <template v-if="thresholds.length">
        <span>
          <span class="sw dash" style="border-color: var(--st-warn)"></span>{{ t('chart.warnThr') }}</span>
        <span>
          <span class="sw dash" style="border-color: var(--st-alarm)"></span>{{ t('chart.alarmThr') }}</span>
      </template>
      <span>
        <span class="sw box" style="background: var(--ch-gap)"></span>{{ t('chart.noData') }}</span>
    </div>
  </template>
  <template v-else>
    <BmsSkeleton layout="chart" bare :height="height" />
    <div class="small muted">{{ t('fp.loadingHistory') }}</div>
  </template>
</template>
