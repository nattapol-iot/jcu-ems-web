<script setup>
import { computed, ref, watch } from 'vue'
import BmsChart from '../components/bms/BmsChart.vue'
import BmsRangeBar from '../components/bms/BmsRangeBar.vue'
import BmsSkeleton from '../components/bms/BmsSkeleton.vue'
import {
  IconDownload,
  IconPlus,
  IconSearch_ as IconSearch,
  IconTrend,
  IconWarn,
  IconX,
} from '../components/icons.js'
import { useI18n } from '../composables/useI18n.js'
import { useToast } from '../composables/useToast.js'
import {
  De as b,
  M as ue,
  Oe as de,
  P as g,
  V as fe,
  _ as v,
  fe as _,
  ke as le,
  q as ce,
  ue as y,
  w as h,
} from '../lib/bms.js'
import { D as M, O as N } from '../lib/bmsRange.js'
import { Ac as C, Mc as E, Nc as x, jc as A, kc as S } from '../lib/trendPoints.js'
import { useBms, useBmsUiStore } from '../stores/bms.js'
import { useBmsDataStore } from '../stores/bmsData.js'
const { t } = useI18n()
const { snapshot } = useBms()
const U = useBmsUiStore().tr
const We = useBmsDataStore()
const W = useToast()
const G = ['1h', '8h', '24h', '7d', '30d', 'custom']
if (!G.includes(U.preset)) U.preset = '24h'
const K = ref(Date.now())
watch(
  () => snapshot.value?.at,
  (e) => {
    const t_ = e ? Date.parse(e) : 0
    if (t_ - K.value >= 60000) K.value = t_
  },
)
const q = computed(() => g(K.value - 90 * ue))
const J = computed(() => {
  const e = M(U, 'clock', q.value, K.value)
  const t_2 = Math.max(y, Math.round((e.to - e.from) / 360 / y) * y)
  return {
    ...e,
    step: t_2,
    label: U.preset === 'custom' ? N(e) : t(`range.p.${U.preset}`),
  }
})
const Ge = (e, t_3) => `${e} ${t(A(e, t_3))}`
const Y = computed(() =>
  U.series.map((e, t_4) => {
    const n = C(e.dev, e.point)
    return {
      ...e,
      name: Ge(e.dev, e.point),
      unit: n.unit,
      digits: n.digits,
      step: n.step,
      color: E[t_4],
      points: We.hist(e.dev, e.point, J.value.from, J.value.to, J.value.step),
    }
  }),
)
const X = computed(() => Y.value.some((e) => !e.points))
const Z = computed(() => {
  const e = Y.value
  if (e.length !== 1 || h[e[0].dev]?.type !== 'temp') return []
  const t_5 = snapshot.value?.thresholds[e[0].dev]
  return t_5
    ? [
        {
          v: t_5.warnHi,
          kind: 'w',
          unit: '°C',
          label: 'High Warning',
        },
        {
          v: t_5.alarmHi,
          kind: 'a',
          unit: '°C',
          label: 'High Alarm',
        },
      ]
    : []
})
const Q = computed(() => ({
  kind: 'line',
  key: `trends-${U.preset}-${U.series.map((e) => e.dev + e.point).join()}`,
  from: J.value.from,
  to: J.value.to,
  series: Y.value.map((e) => ({
    name: e.name,
    unit: e.unit,
    color: e.color,
    digits: e.digits,
    step: e.step,
    points: e.points ?? [],
  })),
  thresholds: Z.value,
  aria: t('trends.chartAria'),
}))
const Ke = computed(() =>
  X.value
    ? []
    : Y.value.map((e) => {
        const t_6 = e.points.map((e) => e.v).filter((e) => e != null)
        const n = (t_7) => (e.unit === 'On/Off' ? (t_7 >= 0.5 ? 'ON' : 'OFF') : ce(t_7, e.digits ?? 1))
        const r = e.points.length ? t_6.length / e.points.length : 0
        return {
          d: e,
          min: t_6.length ? n(Math.min(...t_6)) : '—',
          max: t_6.length ? n(Math.max(...t_6)) : '—',
          avg: t_6.length && e.unit !== 'On/Off' ? n(t_6.reduce((e, t_8) => e + t_8, 0) / t_6.length) : '—',
          cov: r,
        }
      }),
)
const qe = v.filter((e) => S(e).length)
const $ = computed(() => S(h[U.addDev]))
watch(
  () => U.addDev,
  () => {
    if (!$.value.some((e) => e.p === U.addPoint)) U.addPoint = $.value[0]?.p ?? ''
  },
  {
    immediate: true,
  },
)
function Je() {
  const e = C(U.addDev, U.addPoint)
  if (!e) return
  if (U.series.length >= 4) return W.error(t('trends.max4'))
  if (U.series.some((e) => e.dev === U.addDev && e.point === U.addPoint)) return W.error(t('trends.already'))
  const t_9 = new Set(U.series.map((e) => C(e.dev, e.point).unit))
  if ((t_9.add(e.unit), t_9.size > 2)) return W.error(t('trends.max2units'))
  U.series.push({
    dev: U.addDev,
    point: U.addPoint,
  })
}
function Ye(e) {
  U.series = x[e].map((e) => ({
    ...e,
  }))
}
function Xe() {
  const e = Y.value
  if (!e.length || X.value) return
  const t_10 = [
    '# BMS - SIMULATED DATA',
    `# Timezone: ${b}`,
    ['timestamp', ...e.map((e) => le(`${e.dev}.${e.point} (${e.unit})`))].join(','),
  ]
  e[0].points.forEach((n, r) => t_10.push([_(n.t), ...e.map((e) => e.points[r]?.v ?? '')].join(',')))
  de(t_10, `bms-trend-${fe(Date.now())}.csv`)
  W.success(t('trends.csvDone'))
}
</script>

<template>
  <div class="pg-fit">
    <div class="page-head">
      <div>
        <h1>Trends</h1>
        <p>
          {{ t('trends.sub', { tz: b }) }}<span data-demo-only=""> · </span>
          <span class="tag mock">{{ t('topbar.simulated') }}</span>
        </p>
      </div>
    </div>
    <div class="trend-grid fill-row">
      <section class="card fill">
        <div class="card-h">
          <h2>{{ t('trends.shown', { n: U.series.length }) }}</h2>
        </div>
        <div class="card-b stack scroll-y">
          <div>
            <div v-for="(r, i) in U.series" :key="r.dev + r.point" class="series-item">
              <span class="sw" :style="{ background: E[i] }"></span>
              <span class="grow">
                {{ r.dev }} · {{ t(A(r.dev, r.point)) }} <span class="muted small">({{ C(r.dev, r.point)?.unit }})</span>
              </span>
              <button
                type="button"
                class="icon-btn"
                :aria-label="t('trends.remove', { id: r.dev })"
                @click="U.series.splice(i, 1)"
              >
                <IconX class="ic ic-sm" aria-hidden="true" />
              </button>
            </div>
            <template v-if="U.series.length"></template>
            <div v-else class="small muted">{{ t('trends.none') }}</div>
          </div>
          <div class="field">
            <label for="tr-dev">{{ t('trends.device') }}</label>
            <select v-model="U.addDev" id="tr-dev" class="select">
              <option v-for="e in qe" :key="e.id" :value="e.id">{{ e.id }} — {{ e.name }}</option>
            </select>
          </div>
          <div class="field">
            <label for="tr-point">{{ t('trends.value') }}</label>
            <select v-model="U.addPoint" id="tr-point" class="select">
              <option v-for="n in $" :key="n.p" :value="n.p">{{ t(A(U.addDev, n.p)) }} ({{ n.unit }})</option>
            </select>
          </div>
          <button type="button" class="btn" :disabled="U.series.length >= 4" @click="Je">
            <IconPlus class="ic ic-sm" aria-hidden="true" />{{ t('trends.add') }}</button>
          <div class="small muted">{{ t('trends.limit') }}</div>
          <div class="field">
            <span class="lbl">{{ t('trends.presets') }}</span>
            <button v-for="(n, r) in x" :key="r" type="button" class="btn btn-sm" style="justify-content: flex-start" @click="Ye(r)">{{ t(`trends.preset.${r}`) }}</button>
          </div>
        </div>
      </section>
      <section class="card fill">
        <div class="card-h">
          <h2>{{ t('trends.chart', { label: J.label }) }}</h2>
          <button type="button" class="btn btn-sm right" :disabled="!Y.length || X" @click="Xe">
            <IconDownload class="ic ic-sm" aria-hidden="true" />{{ t('trends.csv') }}</button>
        </div>
        <div class="card-b tr-body">
          <BmsRangeBar :state="U" :presets="G" mode="clock" :min="q" :now="K" />
          <div class="small muted" style="margin: 6px 0 8px">
            <IconSearch class="ic ic-sm" aria-hidden="true" /> {{ t('trends.zoomHint') }}</div>
          <template v-if="Y.length">
            <template v-if="X">
              <BmsSkeleton layout="chart" bare :height="300" />
              <div class="small muted" style="margin-top: 6px">{{ t('trends.loading') }}</div>
            </template>
            <template v-else>
              <BmsChart :spec="Q" :height="240" fill />
              <div class="chart-legend" style="margin-top: 8px">
                <span v-for="e in Y" :key="e.name">
                  <span class="sw" :style="{ background: e.color }"></span>{{ e.name }} ({{ e.unit }})</span>
                <template v-if="Z.length">
                  <span>
                    <span class="sw dash" style="border-color: var(--st-warn)"></span>{{ t('trends.thrWarn') }}</span>
                  <span>
                    <span class="sw dash" style="border-color: var(--st-alarm)"></span>{{ t('trends.thrAlarm') }}</span>
                </template>
                <span>
                  <span class="sw box" style="background: var(--ch-gap)"></span>{{ t('trends.gap') }}</span>
              </div>
              <table class="sum-tbl" style="margin-top: 12px">
                <thead>
                  <tr>
                    <th>Series</th>
                    <th>{{ t('trends.min') }}</th>
                    <th>{{ t('trends.max') }}</th>
                    <th>{{ t('trends.avg') }}</th>
                    <th>{{ t('trends.coverage') }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="r in Ke" :key="r.d.name">
                    <td>
                      <span
                        :style="{ display: 'inline-block', width: '10px', height: '10px', borderRadius: '2px', background: r.d.color, marginRight: '6px' }"
                      ></span>{{ r.d.name }}</td>
                    <td class="num">{{ r.min }}</td>
                    <td class="num">{{ r.max }}</td>
                    <td class="num">{{ r.avg }}</td>
                    <td class="num">
                      <span v-if="r.cov < 1" class="st st-warn">
                        <IconWarn class="ic" aria-hidden="true" />{{ Math.round(r.cov * 100) }}%</span>
                      <template v-else>100%</template>
                    </td>
                  </tr>
                </tbody>
              </table>
            </template>
          </template>
          <div v-else class="empty">
            <IconTrend class="ic" aria-hidden="true" />
            <b>{{ t('trends.emptyTitle') }}</b>
            <span>{{ t('trends.emptyText') }}</span>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>
