<script>
var st = {
    class: 'lg',
  },
  ft = {
    class: 'ovt-x',
  },
  on = {
    key: 0,
    class: 'card-b fx-col ea-pane',
  },
  On = {
    class: 'num',
  },
  tr = {
    class: 'note ea-assume',
    style: {
      'margin-top': '8px',
    },
  }
</script>

<script setup>
import { computed, ref } from 'vue'
import BmsChart from '../components/bms/BmsChart.vue'
import BmsRangeBar from '../components/bms/BmsRangeBar.vue'
import BmsRing from '../components/bms/BmsRing.vue'
import BmsSkeleton from '../components/bms/BmsSkeleton.vue'
import {
  IconCheckCircle,
  IconDownload,
  IconEnergy,
  IconGauge,
  IconGroup,
  IconInfo,
  IconLayers,
  IconLeaf,
  IconMeter,
  IconSettings,
  IconSolar,
  IconSun,
  IconTrend,
} from '../components/icons.js'
import { useBmsActions } from '../composables/useBmsActions.js'
import { useI18n } from '../composables/useI18n.js'
import { useToast } from '../composables/useToast.js'
import { H as ce, M as ue, Oe as de, S as pe, V as E, W as fe, j as le, ke as T, q as w } from '../lib/bms.js'
import { D as Se, O as Ce } from '../lib/bmsRange.js'
import { Gl as D, Ll as xe, Rl as ve } from '../lib/energy.js'
import { useBms, useBmsUiStore } from '../stores/bms.js'
import { useBmsDataStore } from '../stores/bmsData.js'
const j = {
  on: '#E8772E',
  off: '#0071C2',
}
const M = {
  kwh: {
    unit: 'kWh',
    d: 0,
  },
  cost: {
    unit: '฿',
    d: 0,
  },
  co2: {
    unit: 'kgCO₂e',
    d: 0,
  },
}
const nr = ['today', 'yesterday', '7d', '30d', 'month', 'lastMonth', '12m', 'custom']
const { t, locale } = useI18n()
const { snapshot } = useBms()
const F = useBmsUiStore().ea
const I = ref('chart')
const L = useBmsActions()
const R = useBmsDataStore()
const ir = useToast()
const z = computed(
  () =>
    ({
      th: 'th-TH',
      en: 'en-US',
      ja: 'ja-JP',
      zh: 'zh-CN',
    })[locale.value] ?? 'en-US',
)
const B = computed(() => snapshot.value?.energy)
const V = computed(() => R.long())
const ar = computed(() => Math.round(R.longProgress * 100))
const H = computed(() => V.value?.meters.get('DPM-01')?.base ?? 0)
const U = computed(() => (snapshot.value ? Date.parse(snapshot.value.at) : Date.now()))
const W = computed(() => B.value?.groups ?? [])
if (F.scope !== 'all' && !W.value.some((e) => e.id === F.scope)) F.scope = 'all'
function or(e) {
  if (F.gran !== 'auto') return F.gran
  const t_ = e.to - e.from
  return t_ <= 259200000 ? 'hour' : t_ <= 6048000000 ? 'day' : 'month'
}
const G = computed(() => {
  const e = Se(F, 'hours', H.value, U.value)
  return {
    from: e.from,
    to: e.to,
    hFrom: F.hFrom,
    hTo: F.hTo,
    dayType: F.dayType,
    gran: or(e),
    scope: F.scope,
  }
})
const K = computed(() =>
  V.value && B.value ? D(V.value.meters, V.value.solar, B.value, G.value, z.value) : null,
)
const q = computed(() => {
  if (!V.value || !B.value) return null
  const e = G.value.to - G.value.from
  return D(
    V.value.meters,
    V.value.solar,
    B.value,
    {
      ...G.value,
      from: G.value.from - e,
      to: G.value.from,
    },
    z.value,
  )
})
const J = (e) => (e.nameKey ? t(e.nameKey) : e.name)
const Y = (e, t_2) => (t_2 ? ((e - t_2) / t_2) * 100 : null)
const X = (e) =>
  e >= 1000
    ? {
        v: w(e / 1000, 2),
        u: 'tCO₂e',
      }
    : {
        v: w(e, 0),
        u: 'kgCO₂e',
      }
const Z = (e, t_3) =>
  F.metric === 'kwh' ? e + t_3 : F.metric === 'cost' ? K.value.cost(e, t_3) : K.value.co2(e + t_3)
const Q = computed(() => {
  const e = K.value
  const t_4 = e.totals
  const n = G.value.to - G.value.from
  const r = e.cost(t_4.on, t_4.off)
  const i = q.value ? q.value.cost(q.value.totals.on, q.value.totals.off) : null
  const a = e.co2(t_4.kwh)
  return {
    T: t_4,
    costT: r,
    dKwh: Y(t_4.kwh, q.value?.totals.kwh),
    dCost: Y(r, i),
    co2: a,
    solarCo2: e.co2(t_4.solar),
    onPct: t_4.kwh ? Math.round((t_4.on / t_4.kwh) * 100) : 0,
    days: Math.max(1, n / ue),
    completePct: t_4.hours ? Math.round(((t_4.hours - t_4.est) / t_4.hours) * 100) : 0,
  }
})
const $ = (e) =>
  e == null
    ? null
    : {
        cls: e > 0 ? 'up' : 'down',
        txt: `${e > 0 ? '▲' : '▼'} ${w(Math.abs(e), 1)}%`,
      }
const sr = computed(() => t(`ea.gran.${G.value.gran}`))
const cr = computed(() => {
  const e = K.value
  const t_5 = e.buckets
  return F.split === 'tou'
    ? [
        {
          name: 'Off-peak',
          color: j.off,
          values: t_5.map((e) => Z(0, e.off)),
        },
        {
          name: 'On-peak',
          color: j.on,
          values: t_5.map((e) => Z(e.on, 0)),
        },
      ]
    : e.defs.map((e) => ({
        name: J(e),
        color: e.color,
        values: t_5.map((t_6) => Z(t_6.v[e.id].on, t_6.v[e.id].off)),
      }))
})
const lr = computed(() => {
  const e = K.value
  return e.buckets.length
    ? {
        kind: 'stack',
        key: `ea-main-${F.split}-${F.metric}-${G.value.gran}`,
        cats: e.buckets.map((e) => ({
          label: e.label,
          title: e.title + (e.dayNote ? ` · ${t(`energyText.${e.dayNote}`)}` : ''),
          est: e.est,
          band: e.band,
        })),
        series: cr.value,
        unit: M[F.metric].unit,
        digits: M[F.metric].d,
        bandLabel: 'On-peak',
        aria: `Consumption ${sr.value}`,
      }
    : null
})
const ur = computed(() => {
  const e = K.value
  const t_7 = e.defs
    .map((t_8) => ({
      d: t_8,
      kg: e.co2(e.groups[t_8.id].kwh),
    }))
    .sort((e, t_9) => t_9.kg - e.kg)
  const n = Math.max(1, ...t_7.map((e) => e.kg))
  return t_7.map((e) => ({
    ...e,
    w: (e.kg / n) * 100,
  }))
})
const dr = computed(() => K.value.heat.slice(-31))
const fr = computed(() => {
  const e = dr.value
  return e.length
    ? {
        kind: 'heat',
        rows: e.map(([e]) => ({
          label: ce(e),
          title: `${E(e)}${xe(e) === 'work' ? '' : ' · ' + t('energyText.holiday')}`,
        })),
        cols: Array.from(
          {
            length: 24,
          },
          (e, t_10) => String(t_10).padStart(2, '0'),
        ),
        values: e.map(([, e]) => e),
        unit: 'kWh',
        mark: (t_11, n) => ve(e[t_11][0] + n * le),
        aria: t('ea.heatAria'),
      }
    : null
})
const pr = computed(() => {
  const e = K.value
  const t_12 = e.defs
    .map((t_13) => ({
      d: t_13,
      g: e.groups[t_13.id],
    }))
    .filter((e) => e.g.kwh > 0 || !e.d.virtual)
  const n = t_12.reduce((e, t_14) => e + t_14.g.kwh, 0) || 1
  return t_12.map((e) => ({
    ...e,
    share: (e.g.kwh / n) * 100,
  }))
})
const mr = computed(
  () =>
    `${Ce({
      from: G.value.from,
      to: G.value.to,
    })}${F.hFrom !== 0 || F.hTo !== 24 ? ` · ${String(F.hFrom).padStart(2, '0')}:00–${String(F.hTo).padStart(2, '0')}:00` : ''}`,
)
function hr() {
  const e = K.value
  if (!e) return
  const t_15 = e.tou
  const n = [
    '# JCU Energy analysis - SIMULATED DATA',
    `# TOU on ${t_15.on} off ${t_15.off} ft ${t_15.ft} THB/kWh, EF ${t_15.ef} kgCO2e/kWh`,
    [
      'period',
      'onpeak_kwh',
      'offpeak_kwh',
      'total_kwh',
      'cost_thb',
      'co2_kg',
      ...e.defs.map((e) => T(`${J(e)} kWh`)),
    ].join(','),
  ]
  e.buckets.forEach((t_16) =>
    n.push(
      [
        T(t_16.title),
        t_16.on.toFixed(2),
        t_16.off.toFixed(2),
        (t_16.on + t_16.off).toFixed(2),
        e.cost(t_16.on, t_16.off).toFixed(2),
        e.co2(t_16.on + t_16.off).toFixed(2),
        ...e.defs.map((e) => (t_16.v[e.id].on + t_16.v[e.id].off).toFixed(2)),
      ].join(','),
    ),
  )
  de(n, `jcu-energy-analysis-${E(Date.now())}.csv`)
  ir.success(t('ed.csvDone'))
}
</script>

<template>
  <div class="pg-fit">
    <div class="page-head">
      <div>
        <h1>{{ t('ea.title') }}</h1>
        <p>
          {{ t('ea.sub') }} <span class="tag mock">{{ t('topbar.simulated') }}</span>
        </p>
      </div>
      <div class="right row wrap">
        <button v-if="K" type="button" class="btn" @click="hr">
          <IconDownload class="ic ic-sm" aria-hidden="true" />Export CSV</button>
        <button type="button" class="btn" @click="L.gotoPath('/analytics/consumption-group')">
          <IconSettings class="ic ic-sm" aria-hidden="true" />{{ t('ea.ratesGroups') }}</button>
      </div>
    </div>
    <template v-if="K">
      <section class="card fbar">
        <div class="card-b">
          <BmsRangeBar :state="F" :presets="nr" mode="hours" :min="H" :now="U" />
          <div class="rg-bar">
            <label class="rg-f">
              <span class="small muted">{{ t('ea.scope') }}</span>
              <select v-model="F.scope" class="select select-sm">
                <option value="all">{{ t('ea.scopeAll', { main: pe }) }}</option>
                <option v-for="e in W" :key="e.id" :value="e.id">{{ e.name }}</option>
              </select>
            </label>
            <div class="seg sm" role="group" :aria-label="t('ea.dayTypeAria')">
              <button v-for="n in ['all', 'work', 'off']" :key="n" type="button" :aria-pressed="F.dayType === n" @click="F.dayType = n">{{ t(`ea.dayType.${n}`) }}</button>
            </div>
            <div class="seg sm" role="group" :aria-label="t('ea.granAria')">
              <button v-for="n in ['auto', 'hour', 'day', 'month']" :key="n" type="button" :aria-pressed="F.gran === n" @click="F.gran = n">{{ t(`ea.granBtn.${n}`) }}</button>
            </div>
            <div class="seg sm" role="group" :aria-label="t('ea.metricAria')">
              <button v-for="n in ['kwh', 'cost', 'co2']" :key="n" type="button" :aria-pressed="F.metric === n" @click="F.metric = n">{{ t(`ea.metric.${n}`) }}</button>
            </div>
            <div class="seg sm" role="group" :aria-label="t('ea.splitAria')">
              <button type="button" :aria-pressed="F.split === 'group'" @click="F.split = 'group'">{{ t('ea.byGroup') }}</button>
              <button type="button" :aria-pressed="F.split === 'tou'" @click="F.split = 'tou'">On / Off-peak</button>
            </div>
          </div>
        </div>
      </section>
      <div class="ovts ea-kpis">
        <div class="ovt b-ok">
          <span class="ovt-g">
            <span class="ovt-ic" style="--c: var(--accent)">
              <IconEnergy class="ic" aria-hidden="true" />
            </span>
          </span>
          <span class="ovt-x">
            <span class="ovt-l">
              <IconEnergy class="ic ic-sm" aria-hidden="true" />{{ t('ea.k.total') }}</span>
            <span class="ovt-v">
              {{ w(Q.T.kwh, 0) }}<small>kWh</small>
            </span>
            <span class="ovt-s">
              <span v-if="$(Q.dKwh)" class="dchg" :class="$(Q.dKwh).cls">{{ $(Q.dKwh).txt }}</span>
              <span>{{ t('ea.vsPrev') }}</span>
            </span>
          </span>
        </div>
        <div class="ovt b-warn">
          <span class="ovt-g">
            <BmsRing
              :segs="[{ v: Q.T.on, color: j.on, label: 'On' }, { v: Q.T.off, color: j.off, label: 'Off' }]"
              :size="64"
            >
              <b>{{ Q.onPct }}</b>
              <small>%</small>
            </BmsRing>
          </span>
          <span class="ovt-x">
            <span class="ovt-l">
              <IconSun class="ic ic-sm" aria-hidden="true" />On-peak</span>
            <span class="ovt-v">
              {{ w(Q.T.on, 0) }}<small>kWh</small>
            </span>
            <span class="ovt-s">
              <span class="lg">
                <i :style="{ &quot;--c&quot;: j.on }"></i>On {{ w(Q.T.on, 0) }}</span>
              <span class="lg">
                <i :style="{ &quot;--c&quot;: j.off }"></i>Off {{ w(Q.T.off, 0) }}</span>
            </span>
          </span>
        </div>
        <div class="ovt b-ok">
          <span class="ovt-g">
            <span class="ovt-ic" style="--c: #c9a227">
              <IconMeter class="ic" aria-hidden="true" />
            </span>
          </span>
          <span class="ovt-x">
            <span class="ovt-l">
              <IconMeter class="ic ic-sm" aria-hidden="true" />{{ t('ea.k.cost') }}</span>
            <span class="ovt-v">
              {{ w(Q.costT, 0) }}<small>฿</small>
            </span>
            <span class="ovt-s">
              <span v-if="$(Q.dCost)" class="dchg" :class="$(Q.dCost).cls">{{ $(Q.dCost).txt }}</span>
              <span>{{ t('ea.avg', { v: w(Q.T.kwh ? Q.costT / Q.T.kwh : 0, 2) }) }}</span>
            </span>
          </span>
        </div>
        <div class="ovt b-ok">
          <span class="ovt-g">
            <span class="ovt-ic" style="--c: #16a34a">
              <IconLeaf class="ic" aria-hidden="true" />
            </span>
          </span>
          <span class="ovt-x">
            <span class="ovt-l">
              <IconLeaf class="ic ic-sm" aria-hidden="true" />{{ t('ea.k.carbon') }}</span>
            <span class="ovt-v">
              {{ X(Q.co2).v }}<small>{{ X(Q.co2).u }}</small>
            </span>
            <span class="ovt-s">
              <span>{{ t('ea.solarCut', { v: w(Q.solarCo2, 0) }) }}</span>
            </span>
          </span>
        </div>
        <div class="ovt b-ok">
          <span class="ovt-g">
            <span class="ovt-ic" style="--c: #db2777">
              <IconTrend class="ic" aria-hidden="true" />
            </span>
          </span>
          <span class="ovt-x">
            <span class="ovt-l">
              <IconTrend class="ic ic-sm" aria-hidden="true" />{{ t('ea.k.peak') }}</span>
            <span class="ovt-v">
              {{ w(Q.T.peakKw, 0) }}<small>kW</small>
            </span>
            <span class="ovt-s">
              <span>{{ Q.T.peakAt ? `${E(Q.T.peakAt)} ${fe(Q.T.peakAt)}` : '—' }}</span>
            </span>
          </span>
        </div>
        <div class="ovt b-ok">
          <span class="ovt-g">
            <span class="ovt-ic" style="--c: #0ea5e9">
              <IconGauge class="ic" aria-hidden="true" />
            </span>
          </span>
          <span class="ovt-x">
            <span class="ovt-l">
              <IconGauge class="ic ic-sm" aria-hidden="true" />{{ t('ea.k.perDay') }}</span>
            <span class="ovt-v">
              {{ w(Q.T.kwh / Q.days, 0) }}<small>kWh</small>
            </span>
            <span class="ovt-s">
              <span>{{ t('ea.co2PerDay', { v: w(Q.co2 / Q.days, 0) }) }}</span>
            </span>
          </span>
        </div>
        <div class="ovt b-ok">
          <span class="ovt-g">
            <span class="ovt-ic" style="--c: #c9a227">
              <IconSolar class="ic" aria-hidden="true" />
            </span>
          </span>
          <span class="ovt-x">
            <span class="ovt-l">
              <IconSolar class="ic ic-sm" aria-hidden="true" />{{ t('ea.k.solar') }}</span>
            <span class="ovt-v">
              {{ w(Q.T.solar, 0) }}<small>kWh</small>
            </span>
            <span class="ovt-s">
              <span>{{ t('ea.solarShare', { p: Q.T.solar + Q.T.mainKwh ? w(Q.T.solar / (Q.T.solar + Q.T.mainKwh) * 100, 1) : 0 }) }}</span>
            </span>
          </span>
        </div>
        <div class="ovt" :class="Q.T.est ? 'b-warn' : 'b-ok'">
          <span class="ovt-g">
            <BmsRing
              :segs="[{ v: Q.T.hours - Q.T.est, color: 'var(--st-ok)', label: 'ok' }, { v: Q.T.est, color: 'var(--st-warn)', label: 'est' }]"
              :size="64"
            >
              <b>{{ Q.completePct }}</b>
              <small>%</small>
            </BmsRing>
          </span>
          <span class="ovt-x">
            <span class="ovt-l">
              <IconCheckCircle class="ic ic-sm" aria-hidden="true" />{{ t('ea.k.complete') }}</span>
            <span class="ovt-v">
              {{ w(Q.T.hours, 0) }}<small>{{ t('ea.h') }}</small>
            </span>
            <span class="ovt-s">
              <span>{{ Q.T.est ? t('ea.estH', { n: Q.T.est }) : t('pm.allMeasured') }}</span>
            </span>
          </span>
        </div>
      </div>
      <div class="ea-grid fill-row">
        <section class="card ea-main fill">
          <div class="tabs ea-tabs" role="tablist">
            <button type="button" role="tab" :aria-selected="I === 'chart'" @click="I = 'chart'">
              <IconTrend class="ic ic-sm" aria-hidden="true" />Consumption {{ sr }}</button>
            <button type="button" role="tab" :aria-selected="I === 'heat'" @click="I = 'heat'">
              <IconLayers class="ic ic-sm" aria-hidden="true" />{{ t('ea.heatTitle') }}</button>
            <button type="button" role="tab" :aria-selected="I === 'table'" @click="I = 'table'">
              <IconGroup class="ic ic-sm" aria-hidden="true" />{{ t('ea.summaryByGroup') }}</button>
            <span class="ea-tags">
              <span class="tag">{{ mr }}</span>
              <span class="tag">{{ M[F.metric].unit }}</span>
              <span
                class="ea-info"
                tabindex="0"
                :title="`${t('ea.assumeTitle')} ${t('ea.assume', { on: K.tou.on, off: K.tou.off, ft: K.tou.ft, ef: K.tou.ef })}`"
                :aria-label="t('ea.assumeTitle')"
              >
                <IconInfo class="ic ic-sm" aria-hidden="true" />
              </span>
            </span>
          </div>
          <div v-if="I === 'chart'" class="card-b fx-col ea-pane">
            <BmsChart v-if="lr" :spec="lr" :height="150" fill />
            <div v-else class="empty">
              <IconTrend class="ic" aria-hidden="true" />
              <b>{{ t('ea.noData') }}</b>
              <span>{{ t('ea.noDataHint') }}</span>
            </div>
            <div class="chart-legend" style="margin-top: 8px">
              <span v-for="e in cr.slice().reverse()" :key="e.name">
                <span class="sw box" :style="{ background: e.color }"></span>{{ e.name }}</span>
              <span v-if="G.gran === 'hour'">
                <span class="sw box band-sw"></span>{{ t('ea.onPeakBand') }}</span>
              <span class="muted">* {{ t('pm.hasEst') }}</span>
            </div>
          </div>
          <div v-else-if="I === 'heat'" class="card-b scroll-y ea-pane">
            <div class="small muted" style="margin-bottom: 6px">
              <template v-if="dr.length < K.heat.length">{{ t('ea.last31') }} · </template>{{ t('ea.heatHint') }}</div>
            <BmsChart v-if="fr" :spec="fr" :height="200" />
          </div>
          <div v-else class="card-b flush ea-pane scroll-y">
            <div class="tbl-x">
              <table class="tbl ed-tbl ea-tbl">
                <thead>
                  <tr>
                    <th>{{ t('ea.col.group') }}</th>
                    <th class="num">kWh</th>
                    <th class="num">On-peak</th>
                    <th class="num">Off-peak</th>
                    <th>On / Off</th>
                    <th class="num">{{ t('ea.col.cost') }}</th>
                    <th class="num">kgCO₂e</th>
                    <th>{{ t('ea.col.share') }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="r in pr" :key="r.d.id">
                    <td>
                      <span class="sw-dot" :style="{ background: r.d.color }"></span>{{ J(r.d) }} <div v-if="r.d.ids.length &amp;&amp; F.scope === 'all'" class="small muted">
                        <template v-for="(n, r) in r.d.ids">
                          <template v-if="r">{{ ' ' }}</template>
                          <button type="button" class="cellbtn mono" @click="L.energyOf(n)">{{ n }}</button>
                        </template>
                      </div>
                    </td>
                    <td class="num">
                      <b>{{ w(r.g.kwh, 0) }}</b>
                    </td>
                    <td class="num">{{ w(r.g.on, 0) }}</td>
                    <td class="num">{{ w(r.g.off, 0) }}</td>
                    <td>
                      <span class="tou-bar">
                        <i :style="{ width: `${r.g.kwh ? r.g.on / r.g.kwh * 100 : 0}%` }"></i>
                      </span>
                      <span class="small muted mono">{{ r.g.kwh ? Math.round(r.g.on / r.g.kwh * 100) : 0 }}%</span>
                    </td>
                    <td class="num">{{ w(K.cost(r.g.on, r.g.off), 0) }}</td>
                    <td class="num">{{ w(K.co2(r.g.kwh), 0) }}</td>
                    <td>
                      <span class="share">
                        <i :style="{ width: `${r.share}%`, background: r.d.color }"></i>
                      </span>
                      <span class="small mono">{{ w(r.share, 1) }}%</span>
                    </td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr>
                    <td>
                      <b>{{ t('ea.total') }}</b>
                    </td>
                    <td class="num">
                      <b>{{ w(Q.T.kwh, 0) }}</b>
                    </td>
                    <td class="num">{{ w(Q.T.on, 0) }}</td>
                    <td class="num">{{ w(Q.T.off, 0) }}</td>
                    <td></td>
                    <td class="num">
                      <b>{{ w(Q.costT, 0) }}</b>
                    </td>
                    <td class="num">
                      <b>{{ w(Q.co2, 0) }}</b>
                    </td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </section>
        <div class="ea-side scroll-y">
          <section class="card">
            <div class="card-h">
              <h2>
                <IconSun class="ic ic-sm" aria-hidden="true" /> On-peak / Off-peak</h2>
            </div>
            <div class="card-b">
              <div class="ea-tou">
                <BmsRing
                  :segs="[{ v: Q.T.on, color: j.on, label: 'On' }, { v: Q.T.off, color: j.off, label: 'Off' }]"
                  :size="150"
                  :sw="20"
                >
                  <b>{{ w(Q.T.kwh, 0) }}</b>
                  <small>kWh</small>
                </BmsRing>
                <ul class="ea-tl">
                  <li>
                    <i :style="{ &quot;--c&quot;: j.on }"></i>
                    <span class="grow">
                      <b>On-peak</b>
                      <small>{{ t('ea.onHours') }}</small>
                    </span>
                    <span class="num">
                      <b>{{ w(Q.T.on, 0) }}</b> kWh<small>{{ w(Q.T.on * (K.tou.on + K.tou.ft), 0) }} ฿ · {{ Q.onPct }}%</small>
                    </span>
                  </li>
                  <li>
                    <i :style="{ &quot;--c&quot;: j.off }"></i>
                    <span class="grow">
                      <b>Off-peak</b>
                      <small>{{ t('ea.offHours') }}</small>
                    </span>
                    <span class="num">
                      <b>{{ w(Q.T.off, 0) }}</b> kWh<small>{{ w(Q.T.off * (K.tou.off + K.tou.ft), 0) }} ฿ · {{ 100 - Q.onPct }}%</small>
                    </span>
                  </li>
                </ul>
              </div>
              <div class="note" style="margin-top: 10px">
                <IconInfo class="ic" aria-hidden="true" />
                <div>
                  {{ t('ea.shift') }} <b>{{ w(Q.T.on * 0.1 * (K.tou.on - K.tou.off), 0) }} ฿</b> {{ t('ea.shift2') }}</div>
              </div>
            </div>
          </section>
          <section class="card">
            <div class="card-h">
              <h2>
                <IconLeaf class="ic ic-sm" aria-hidden="true" /> {{ t('ea.carbonByGroup') }}</h2>
              <span class="small muted right">kgCO₂e</span>
            </div>
            <div class="card-b">
              <div class="ea-co2-h">
                <span class="ea-leaf">
                  <IconLeaf class="ic" aria-hidden="true" />
                </span>
                <span>
                  <span class="ovt-v">
                    {{ X(Q.co2).v }}<small>{{ X(Q.co2).u }}</small>
                  </span>
                  <span class="small muted">{{ t('ea.efLine', { ef: K.tou.ef, v: w(Q.solarCo2, 0) }) }}</span>
                </span>
              </div>
              <ul class="ea-bars">
                <li v-for="r in ur" :key="r.d.id">
                  <span class="ell">{{ J(r.d) }}</span>
                  <span class="bar">
                    <i :style="{ width: `${r.w}%`, background: r.d.color }"></i>
                  </span>
                  <span class="num mono">{{ w(r.kg, 0) }}</span>
                </li>
              </ul>
            </div>
          </section>
        </div>
      </div>
      <div class="note ea-assume" style="margin-top: 8px">
        <IconInfo class="ic" aria-hidden="true" />
        <div>
          <b>{{ t('ea.assumeTitle') }}</b> {{ t('ea.assume', { on: K.tou.on, off: K.tou.off, ft: K.tou.ft, ef: K.tou.ef }) }}</div>
      </div>
    </template>
    <div v-else class="sk-stack">
      <BmsSkeleton layout="kpis" :n="4" />
      <BmsSkeleton layout="kpis" :n="4" />
      <BmsSkeleton layout="chart" :height="340" />
      <div class="small muted">{{ t('ea.loading') }} {{ ar }}%</div>
    </div>
  </div>
</template>
