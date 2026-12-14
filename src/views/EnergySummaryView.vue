<script>
var st = {
    class: 'card span-7 fill',
  },
  Bt = '#A3A3A3',
  M = '#D4D4D8'
</script>

<script setup>
import { computed } from 'vue'
import BmsChart from '../components/bms/BmsChart.vue'
import BmsSkeleton from '../components/bms/BmsSkeleton.vue'
import {
  IconDownload,
  IconEnergy,
  IconGroup,
  IconInfo,
  IconMeter,
  IconPower,
  IconSolar,
  IconTrend,
  IconWarn,
} from '../components/icons.js'
import { useBmsActions } from '../composables/useBmsActions.js'
import { useI18n } from '../composables/useI18n.js'
import { useToast } from '../composables/useToast.js'
import {
  De as C,
  F as oe,
  I as se,
  M as fe,
  N as x,
  Oe as pe,
  P as ae,
  R as ue,
  S as T,
  U as le,
  V as me,
  W as w,
  fe as ce,
  j as de,
  ke as S,
  q as b,
  z as he,
} from '../lib/bms.js'
import { uu as _e } from '../lib/bmsStatus.js'
import { Ml as be, Ol as E } from '../lib/energy.js'
import { useBms, useBmsUiStore } from '../stores/bms.js'
import { useBmsDataStore } from '../stores/bmsData.js'
import { completedMonthCost } from '../lib/budget.js'
import EnergyBudget from './energySummary/EnergyBudget.vue'
import BmsDonut from './energySummary/BmsDonut.vue'
const { t, locale } = useI18n()
const { snapshot, model, tr } = useBms()
const P = useBmsUiStore().ed
const F = useBmsActions()
const I = useBmsDataStore()
const Vt = useToast()
const Ht = computed(
  () =>
    ({
      th: 'th-TH',
      en: 'en-US',
      ja: 'ja-JP',
      zh: 'zh-CN',
    })[locale.value] ?? 'en-US',
)
const L = computed(() => snapshot.value?.energy)
const Ut = computed(() => !!snapshot.value && !!L.value && I.ready())
const R = computed(() => P.period === 'day')
const z = computed(() => {
  const e = snapshot.value ? Date.parse(snapshot.value.at) : Date.now()
  const t_ = ae(e)
  return {
    now: e,
    d0: t_,
    y0: t_ - fe,
    hNow: he(e),
    m0: oe(e),
    pm0: se(e),
  }
})
const B = computed(() => {
  if (!Ut.value) return null
  const e = z.value
  const t_2 = {}
  for (let n of [T, ...E]) {
    const r = I.summaryFor(n, e.d0, e.now, true)
    const i = I.summaryFor(n, e.m0, e.now, true)
    t_2[n] = {
      today: r.kwh,
      month: i.kwh,
      cmpT: I.summaryFor(n, e.d0, e.hNow, false).kwh,
      cmpY: I.summaryFor(n, e.y0, e.y0 + (e.hNow - e.d0), false).kwh,
      cmpM: I.summaryFor(n, e.m0, e.d0, false).kwh,
      cmpPM: I.summaryFor(n, e.pm0, e.pm0 + (e.d0 - e.m0), false).kwh,
      est: r.hasEstimate || r.hasMissing || i.hasEstimate || i.hasMissing,
    }
  }
  const n = be(L.value)
  const r = (e, n) => {
    const r = (e) => n.reduce((n, r) => n + (t_2[r]?.[e] || 0), 0)
    return {
      ...e,
      ids: n,
      today: r('today'),
      month: r('month'),
      cmpT: r('cmpT'),
      cmpY: r('cmpY'),
      cmpM: r('cmpM'),
      cmpPM: r('cmpPM'),
      est: n.some((e) => t_2[e]?.est),
    }
  }
  const i = L.value.groups.map((e) => r(e, e.meters))
  if (n.unassigned.length)
    i.push(
      r(
        {
          id: '_other',
          name: t('ed.ungrouped'),
          color: Bt,
        },
        n.unassigned,
      ),
    )
  const a = r(
    {
      id: T,
      name: t('ed.plant'),
      color: '',
    },
    [T],
  )
  const o = r(
    {
      id: '_s',
      name: '',
      color: '',
    },
    E,
  )
  i.push({
    id: '_unmet',
    name: t('ed.unmetered'),
    color: M,
    ids: [],
    today: Math.max(0, a.today - o.today),
    month: Math.max(0, a.month - o.month),
    cmpT: Math.max(0, a.cmpT - o.cmpT),
    cmpY: Math.max(0, a.cmpY - o.cmpY),
    cmpM: 0,
    cmpPM: 0,
    est: a.est || o.est,
    virtual: true,
  })
  return {
    rows: i,
    main: a,
    ck: n,
  }
})
const V = computed(() => (R.value ? 'today' : 'month'))
const H = computed(() => B.value?.main[V.value] ?? 0)
const U = (e, t_3) => (t_3 ? ((e - t_3) / t_3) * 100 : null)
const W = computed(() =>
  L.value ? I.touCost(T, R.value ? z.value.d0 : z.value.m0, z.value.now, L.value.tou) : null,
)
const G = computed(() => (L.value ? I.touCost(T, z.value.m0, z.value.now, L.value.tou) : null))
const completedCost = computed(() => {
  const { m0, d0 } = z.value
  return completedMonthCost(I, T, m0, d0, L.value.tou)
})
const K = computed(() => (G.value?.kwh ? G.value.baht / G.value.kwh : null))
const q = (e) => (K.value == null ? '—' : b(e * K.value, 0))
const J = computed(() =>
  L.value ? `TOU ${b(L.value.tou.on, 4)} / ${b(L.value.tou.off, 4)} + Ft ${b(L.value.tou.ft, 4)} ฿/kWh` : '',
)
const Y = computed(() =>
  (I.hourly('DPM-01', z.value.d0) ?? []).reduce(
    (e, t_4) => (t_4.value != null && t_4.kind !== 'partial' && t_4.value > (e ? e.value : -1) ? t_4 : e),
    null,
  ),
)
const X = computed(() => snapshot.value?.devices['SOL-01']?.values?.kwhToday || 0)
const Wt = computed(() =>
  model.value ? _e(model.value.state(T), snapshot.value?.gateway.connected ?? true, tr) : '—',
)
const Gt = computed(() =>
  B.value
    ? B.value.rows.map((e) => ({
        name: e.name,
        value: e[V.value],
        color: e.color,
      }))
    : [],
)
const Kt = computed(() => (B.value ? B.value.rows.filter((e) => e[V.value] > 0 || !e.virtual) : []))
function Z(e, t_5) {
  const n = Array.from(
    {
      length: 24,
    },
    () => ({
      v: 0,
      est: false,
      fut: true,
    }),
  )
  e.forEach((e) =>
    (I.hourly(e, t_5) ?? []).forEach((e, t_6) => {
      const r = n[t_6]
      if (e.value != null) {
        r.v += e.value
        r.fut = false
      }
      if (e.kind === 'estimated' || e.kind === 'reset' || e.kind === 'missing') r.est = true
      if (e.kind === 'partial') r.partial = true
    }),
  )
  return n
}
function Q(e, t_7, n) {
  const r = Array.from(
    {
      length: n,
    },
    () => ({
      v: 0,
      est: false,
      fut: true,
    }),
  )
  e.forEach((e) =>
    (I.daily(e, t_7, n) ?? []).forEach((e, t_8) => {
      const n = r[t_8]
      if (e.value != null) {
        n.v += e.value
        n.fut = false
      }
      if (e.kind === 'estimated' || e.kind === 'reset') n.est = true
      if (e.kind === 'partial') n.partial = true
    }),
  )
  return r
}
const $ = computed(() => {
  const e = B.value
  if (!e) return null
  const t_9 = z.value
  const n = e.rows.filter((e) => !e.virtual)
  let r
  let i
  let a
  let o = null
  let s
  let c
  if (R.value)
    ((r = n.map((e) => ({
      name: e.name,
      color: e.color,
      data: Z(e.ids, t_9.d0),
    }))),
      (s = Z([T], t_9.d0)),
      (c = Z(E, t_9.d0)),
      (i = s.map((e, t_10) => String(t_10).padStart(2, '0'))),
      (a = t('ed.hourAria')),
      (o = x(t_9.now).h - 1))
  else {
    const e = ue(t_9.now)
    r = n.map((n) => ({
      name: n.name,
      color: n.color,
      data: Q(n.ids, t_9.m0, e),
    }))
    s = Q([T], t_9.m0, e)
    c = Q(E, t_9.m0, e)
    i = s.map((e, t_11) => String(t_11 + 1))
    a = t('ed.dayAria')
  }
  r.push({
    name: t('ed.unmetered'),
    color: M,
    data: s.map((e, t_12) => ({
      v: Math.max(0, e.v - c[t_12].v),
      fut: e.fut,
      est: e.est,
      partial: e.partial,
    })),
  })
  return {
    spec: {
      kind: 'stack',
      key: R.value ? 'ed-day' : 'ed-month',
      unit: 'kWh',
      aria: a,
      nowIdx: o != null && o >= 0 ? o : null,
      cats: i.map((e, t_13) => ({
        label: e,
        title: `${a} · ${e}`,
        fut: r.every((e) => e.data[t_13].fut),
        est: r.some((e) => e.data[t_13].est && !e.data[t_13].fut),
        partial: r.some((e) => e.data[t_13].partial),
      })),
      series: r.map((e) => ({
        name: e.name,
        color: e.color,
        values: e.data.map((e) => (e.fut ? 0 : e.v)),
      })),
    },
    ser: r,
  }
})
function qt() {
  const e = B.value
  if (!e) return
  const t_14 = z.value
  const n = [
    '# JCU Utility Monitoring - Energy summary by group (SIMULATED DATA)',
    `# Generated ${ce(t_14.now)} ${C} · ${J.value}`,
    'group,meters,today_kWh,month_kWh,share_month_pct,cost_month_THB',
  ]
  e.rows
    .concat([
      {
        ...e.main,
        name: `Plant total (${T})`,
      },
    ])
    .forEach((t_15) =>
      n.push(
        [
          S(t_15.name),
          S(t_15.ids.join(' ')),
          t_15.today.toFixed(2),
          t_15.month.toFixed(2),
          e.main.month ? ((t_15.month / e.main.month) * 100).toFixed(1) : '0',
          K.value == null ? '' : (t_15.month * K.value).toFixed(0),
        ].join(','),
      ),
    )
  pe(n, `jcu-energy-groups-${me(t_14.now)}.csv`)
  Vt.success(t('ed.csvDone'))
}
</script>

<template>
  <div class="pg-fit">
    <div class="page-head">
      <div>
        <h1>{{ t('ed.title') }}</h1>
        <p>
          {{ t('ed.sub', { main: T, tz: C }) }}<span data-demo-only=""> · </span>
          <span class="tag mock">{{ t('topbar.simulated') }}</span>
        </p>
      </div>
      <div v-if="B" class="right row wrap" style="gap: 8px">
        <div class="seg" role="group" :aria-label="t('ed.periodAria')">
          <button type="button" :aria-pressed="R" @click="P.period = 'day'">{{ t('ed.today') }}</button>
          <button type="button" :aria-pressed="!R" @click="P.period = 'month'">{{ t('ed.month') }}</button>
        </div>
        <button type="button" class="btn btn-primary" @click="F.gotoPath('/analytics/energy-analysis')">
          <IconTrend class="ic ic-sm" aria-hidden="true" />{{ t('ed.toAnalysis') }}</button>
        <EnergyBudget :cost="completedCost" :date="x(z.now)" :estimated="B.main.est" />
        <button type="button" class="btn" @click="qt">
          <IconDownload class="ic ic-sm" aria-hidden="true" />Export CSV</button>
        <button type="button" class="btn" @click="F.gotoPath('/analytics/consumption-group')">
          <IconGroup class="ic ic-sm" aria-hidden="true" />{{ t('ed.groupSettings') }}</button>
      </div>
    </div>
    <template v-if="B">
      <div class="kpis">
        <div class="kpi" :class="B.main.est ? 'b-warn' : 'b-ok'">
          <span class="k-l">
            <IconEnergy class="ic ic-sm" aria-hidden="true" />{{ t('ed.kToday') }}</span>
          <span class="k-v">
            {{ b(B.main.today, 0) }}<span class="u">kWh</span>
          </span>
          <span class="k-s">
            {{ t('ed.vsYd') }} <template v-for="r in [U(B.main.cmpT, B.main.cmpY)]">
              <span v-if="r == null" class="muted">—</span>
              <span v-else :style="{ color: r > 0 ? 'var(--st-warn)' : 'var(--st-ok)' }">{{ r > 0 ? '▲ +' : '▼ ' }}{{ b(r, 1) }}%</span>
            </template>
          </span>
        </div>
        <div class="kpi" :class="B.main.est ? 'b-warn' : 'b-ok'">
          <span class="k-l">
            <IconEnergy class="ic ic-sm" aria-hidden="true" />{{ t('ed.kMonth') }}</span>
          <span class="k-v">
            {{ b(B.main.month, 0) }}<span class="u">kWh</span>
          </span>
          <span class="k-s">
            {{ t('ed.vsPm') }} <template v-for="r in [U(B.main.cmpM, B.main.cmpPM)]">
              <span v-if="r == null" class="muted">—</span>
              <span v-else :style="{ color: r > 0 ? 'var(--st-warn)' : 'var(--st-ok)' }">{{ r > 0 ? '▲ +' : '▼ ' }}{{ b(r, 1) }}%</span>
            </template>
          </span>
        </div>
        <div class="kpi">
          <span class="k-l">
            <IconPower class="ic ic-sm" aria-hidden="true" />{{ t('ed.kPeak') }}</span>
          <span class="k-v">
            {{ Y ? b(Y, 0) : '—' }}<span class="u">kW</span>
          </span>
          <span class="k-s">{{ Y ? t('ed.peakSub', { a: w(Y.t), b: w(Y.t + de) }) : t('ed.noFullHour') }}</span>
        </div>
        <div class="kpi">
          <span class="k-l">
            <IconSolar class="ic ic-sm" aria-hidden="true" />{{ t('ed.kSolar') }}</span>
          <span class="k-v">
            {{ b(X, 0) }}<span class="u">kWh</span>
          </span>
          <span class="k-s">{{ t('ed.solarShare', { p: B.main.today + X ? b(X / (B.main.today + X) * 100, 1) : 0 }) }}</span>
        </div>
        <div class="kpi">
          <span class="k-l">
            <IconMeter class="ic ic-sm" aria-hidden="true" />{{ R ? t('ed.kCostDay', { until: Wt }) : t('ed.kCostMonth') }} <span class="est-tag">{{ t('ed.estimate') }}</span>
          </span>
          <span class="k-v">
            {{ W ? b(W.baht, 0) : '—' }}<span class="u">฿</span>
          </span>
          <span class="k-s">
            {{ J }} · <button type="button" class="link-btn" @click="F.gotoPath('/analytics/consumption-group')">{{ t('ed.edit') }}</button>
          </span>
        </div>
      </div>
      <div v-if="B.ck.duplicates.length" class="note warn">
        <IconWarn class="ic" aria-hidden="true" />
        <div>
          <b>{{ t('ed.dupTitle') }}</b>
          <template v-for="(e, n) in B.ck.duplicates">
            <template v-if="n">, </template>
            <span class="mono">{{ e }}</span>
          </template> — {{ t('ed.dupText') }} <button type="button" class="link-btn" @click="F.gotoPath('/analytics/consumption-group')">{{ t('ed.editGroups') }}</button>
        </div>
      </div>
      <div v-if="B.ck.unassigned.length" class="note">
        <IconInfo class="ic" aria-hidden="true" />
        <div>
          {{ t('ed.unassigned', { n: B.ck.unassigned.length }) }} (<template v-for="(e, n) in B.ck.unassigned">
            <template v-if="n">, </template>
            <span class="mono">{{ e }}</span>
          </template>) — {{ t('ed.unassignedHint') }}</div>
      </div>
      <div class="en-grid fill-row ed-grid" style="margin-top: 8px">
        <section class="card span-7 fill">
          <div class="card-h">
            <h2>{{ R ? t('ed.hourTitle') : t('ed.dayTitle', { m: le(z.now, Ht) }) }}</h2>
          </div>
          <div class="card-b fx-col fit-h">
            <BmsChart v-if="$" :spec="$.spec" :height="160" fill />
            <div class="chart-legend" style="margin-top: 6px">
              <span v-for="e in $?.ser ?? []" :key="e.name" class="lg-dup">
                <span class="sw box" :style="{ background: e.color }"></span>{{ e.name }}</span>
              <span>
                <b>*</b> {{ t('ed.estLegend') }}</span>
              <span>
                <span class="sw box" style="background: var(--ch-1); opacity: 0.5"></span>{{ R ? t('pm.lg.curHour') : t('pm.lg.today') }}</span>
            </div>
          </div>
        </section>
        <section class="card span-5 fill">
          <div class="card-h">
            <h2>{{ t('ed.shareTitle', { p: R ? t('ed.today') : t('ed.month') }) }}</h2>
          </div>
          <div class="card-b ed-share scroll-y">
            <BmsDonut :items="Gt" unit="kWh" :aria="t('ed.donutAria')" />
            <ul class="ed-legend">
              <li v-for="r in Kt" :key="r.id">
                <span class="sw" :style="{ background: r.color }"></span>
                <span class="grow">{{ r.name }}</span>
                <b class="num">{{ b(r[V], 0) }}</b>
                <span class="muted num" style="width: 52px; text-align: right">{{ H ? b(r[V] / H * 100, 1) : 0 }}%</span>
              </li>
            </ul>
          </div>
        </section>
        <section class="card span-12 fill">
          <div class="card-h">
            <h2>{{ t('ed.byGroup') }}</h2>
            <span class="small muted">{{ t('ed.byGroupHint') }}</span>
          </div>
          <div class="tbl-x scroll-y fit-h">
            <table class="sum-tbl ed-tbl">
              <thead>
                <tr>
                  <th style="text-align: left">{{ t('ed.col.group') }}</th>
                  <th>{{ t('pm.col.today') }}</th>
                  <th>{{ t('ed.col.vsYd') }}</th>
                  <th>{{ t('pm.col.month') }}</th>
                  <th>{{ t('ed.col.share') }}</th>
                  <th>{{ t('ed.col.cost') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="a in B.rows" :key="a.id" :class="{ muted: a.virtual }">
                  <td style="text-align: left">
                    <span class="sw-dot" :style="{ background: a.color }"></span>{{ a.name }}<template v-if="a.est">
                      {{ ' ' }}<span class="c-warn" :title="t('pm.hasEst')">*</span>
                    </template>
                    <div class="small muted">
                      <template v-if="a.virtual">{{ t('ed.calcNotMeter') }}</template>
                      <template v-else-if="a.ids.length">
                        <template v-for="(n, r) in a.ids">
                          <template v-if="r">{{ ' ' }}</template>
                          <button type="button" class="cellbtn mono" @click="F.energyOf(n)">{{ n }}</button>
                        </template>
                      </template>
                      <template v-else>{{ t('ed.noMeters') }}</template>
                    </div>
                  </td>
                  <td class="num">{{ b(a.today, 1) }}</td>
                  <td class="num">
                    <template v-for="r in [U(a.cmpT, a.cmpY)]">
                      <span v-if="r == null" class="muted">—</span>
                      <span v-else :style="{ color: r > 0 ? 'var(--st-warn)' : 'var(--st-ok)' }">{{ r > 0 ? '▲ +' : '▼ ' }}{{ b(r, 1) }}%</span>
                    </template>
                  </td>
                  <td class="num">{{ b(a.month, 0) }}</td>
                  <td class="num">{{ B.main.month ? b(a.month / B.main.month * 100, 1) : 0 }}%</td>
                  <td class="num">{{ q(a.month) }}</td>
                </tr>
              </tbody>
              <tfoot>
                <tr>
                  <td style="text-align: left">
                    <b>{{ t('ed.plantTotal', { main: T }) }}</b>
                  </td>
                  <td class="num">
                    <b>{{ b(B.main.today, 1) }}</b>
                  </td>
                  <td class="num">
                    <template v-for="r in [U(B.main.cmpT, B.main.cmpY)]">
                      <span v-if="r == null" class="muted">—</span>
                      <span v-else :style="{ color: r > 0 ? 'var(--st-warn)' : 'var(--st-ok)' }">{{ r > 0 ? '▲ +' : '▼ ' }}{{ b(r, 1) }}%</span>
                    </template>
                  </td>
                  <td class="num">
                    <b>{{ b(B.main.month, 0) }}</b>
                  </td>
                  <td class="num">100%</td>
                  <td class="num">
                    <b>{{ q(B.main.month) }}</b>
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>
      </div>
    </template>
    <div v-else class="sk-stack">
      <BmsSkeleton layout="kpis" :n="5" />
      <BmsSkeleton layout="chart" :height="340" />
      <div class="small muted">{{ t('ed.computing') }}</div>
    </div>
  </div>
</template>
