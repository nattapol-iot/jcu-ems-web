<script>
var k = {
    class: 'right row wrap',
  },
  st = {
    class: 'mono nowrap',
  },
  mt = {
    class: 'def-list',
  }
</script>

<script setup>
import { computed } from 'vue'
import BmsChart from '../components/bms/BmsChart.vue'
import BmsSkeleton from '../components/bms/BmsSkeleton.vue'
import BmsVqTag from '../components/bms/BmsVqTag.vue'
import AcOpsTable from '../components/common/AcOpsTable.vue'
import { IconCheckCircle, IconInfo, IconMeter, IconWarn } from '../components/icons.js'
import { useI18n } from '../composables/useI18n.js'
import {
  De as de,
  F as re,
  H as se,
  I as ie,
  M as ue,
  N as ce,
  P as ne,
  R as le,
  S,
  U as ae,
  V as pe,
  W as fe,
  _ as oe,
  q as b,
  w as x,
  z as me,
} from '../lib/bms.js'
import { useBms, useBmsUiStore } from '../stores/bms.js'
import { useBmsDataStore } from '../stores/bmsData.js'
const { t, locale } = useI18n()
const { snapshot, model } = useBms()
const z = useBmsUiStore()
const B = z.en
const V = useBmsDataStore()
const H = oe.filter((e) => e.type === 'pm' && e.meter?.parent === 'DPM-01')
const U = [S, ...H.map((e) => e.id)]
const W = computed(() => x[B.scope])
const gt = computed(() => !!snapshot.value && V.ready())
const G = computed(() => (snapshot.value ? Date.parse(snapshot.value.at) : Date.now()))
const _t = computed(
  () =>
    ({
      th: 'th-TH',
      en: 'en-US',
      ja: 'ja-JP',
      zh: 'zh-CN',
    })[locale.value] ?? 'en-US',
)
const K = (e, t_) => (t_ ? ((e - t_) / t_) * 100 : null)
const q = computed(() => model.value?.state(B.scope))
const J = computed(() => V.meterSummary(B.scope))
const Y = computed(() => {
  const e = G.value
  const t_2 = ne(e)
  const n = t_2 - ue
  const r = me(e)
  const i = re(e)
  const a = ie(e)
  const o = V.summaryFor(B.scope, t_2, r, false)
  const s = V.summaryFor(B.scope, n, n + (r - t_2), false)
  const c = V.summaryFor(B.scope, i, t_2, false)
  const l = V.summaryFor(B.scope, a, a + (t_2 - i), false)
  return {
    d0: t_2,
    y0: n,
    hNow: r,
    m0: i,
    pm0: a,
    today: o,
    yd: s,
    dch: o && s ? K(o.kwh, s.kwh) : null,
    mch: c && l ? K(c.kwh, l.kwh) : null,
    lastDay: ce(t_2 - 1).d,
  }
})
const vt = (e) => (e && (e.hasEstimate || e.hasMissing) ? 'b-warn' : 'b-ok')
const yt = (e) => (e.note ? t(`energyText.${e.note.key}`, e.note.params) : void 0)
const bt = (e) =>
  e.map((e) => ({
    label: e.label,
    value: e.value,
    kind: e.kind,
    title: e.title,
    note: yt(e),
  }))
const X = computed(() => {
  const e = Y.value
  if (B.mode === 'hour') {
    const t_4 = V.hourly(B.scope, e.d0)
    const n = V.hourly(B.scope, e.y0)
    return {
      title: t('pm.hourTitle', {
        d: pe(e.d0),
      }),
      cmpLabel: t('pm.cmpHour'),
      bars: t_4,
      prev: n,
    }
  }
  const t_3 = le(G.value)
  const n = V.daily(B.scope, e.m0, t_3)
  const r =
    V.daily(B.scope, e.pm0, t_3)?.map((t_5) =>
      t_5.t >= e.m0
        ? {
            ...t_5,
            value: null,
          }
        : t_5,
    ) ?? null
  return {
    title: t('pm.dayTitle', {
      m: ae(G.value, _t.value),
    }),
    cmpLabel: t('pm.cmpDay'),
    bars: n,
    prev: r,
  }
})
const Z = computed(() => {
  const e = X.value
  return !e.bars || !e.prev
    ? null
    : {
        kind: 'bar',
        bars: bt(e.bars),
        compare: e.prev.map((e) => ({
          value: e.value,
        })),
        unit: 'kWh',
        seriesLabel: t('pm.used'),
        compareLabel: e.cmpLabel,
        aria: e.title,
      }
})
const Q = computed(() => {
  const e = V.meterSummary(S)
  const t_6 = H.map((e) => ({
    d: e,
    s: V.meterSummary(e.id),
  }))
  if (!e || t_6.some((e) => !e.s)) return null
  const n = e.today.kwh - t_6.reduce((e, t_7) => e + t_7.s.today.kwh, 0)
  const r = e.today.hasEstimate || t_6.some((e) => e.s.today.hasEstimate)
  return {
    main: e,
    subs: t_6.sort((e, t_8) => t_8.s.today.kwh - e.s.today.kwh),
    unmetT: n,
    unmetEst: r,
  }
})
const $ = (e) => (e && (e.hasEstimate || e.hasMissing) ? ' *' : '')
const xt = computed(() =>
  U.map((e) => {
    const t_9 = V.meterSummary(e)
    return {
      id: e,
      d: x[e],
      s: t_9,
      notes:
        [
          t_9?.resets.length
            ? t('pm.note.replaced', {
                d: se(t_9.resets[0].start),
              })
            : '',
          t_9?.month?.estimatedH
            ? t('pm.note.gap', {
                n: t_9.month.estimatedH,
              })
            : '',
          model.value && model.value.state(e).quality !== 'good' ? 'Offline/Last known' : '',
        ]
          .filter(Boolean)
          .join(' · ') || '—',
    }
  }),
)
const St = computed(() => snapshot.value?.devices[S]?.values?.kwhReading)
const Ct = (e) =>
  e.d.meter?.role === 'main'
    ? t('pm.roleMain')
    : t('pm.roleSub', {
        p: e.d.meter?.parent ?? '',
      })
const wt = computed(() => [
  {
    key: 'id',
    label: t('pm.col.meter'),
    cls: 'tagcell',
  },
  {
    key: 'name',
    label: t('pm.col.name'),
    text: (e) => e.d.name,
  },
  {
    key: 'role',
    label: t('pm.col.role'),
    text: Ct,
  },
  {
    key: 'today',
    label: t('pm.col.today'),
    num: true,
    text: (e) => e.s?.today?.kwh ?? 0,
  },
  {
    key: 'month',
    label: t('pm.col.month'),
    num: true,
    text: (e) => e.s?.month?.kwh ?? 0,
  },
  {
    key: 'measured',
    label: t('pm.col.measured'),
    num: true,
    text: (e) => (e.s?.month ? Math.round(e.s.month.completeness * 100) : 0),
  },
  {
    key: 'notes',
    label: t('pm.col.note'),
  },
])
</script>

<template>
  <div class="pg-fit">
    <div class="page-head">
      <div>
        <h1>{{ t('pm.title') }}</h1>
        <p>
          {{ t('pm.sub', { tz: de }) }}<span data-demo-only=""> · </span>
          <span class="tag mock">{{ t('topbar.simulated') }}</span>
        </p>
      </div>
      <div class="right row wrap">
        <div class="field">
          <label for="en-scope">{{ t('pm.scope') }}</label>
          <select v-model="B.scope" id="en-scope" class="select">
            <option v-for="n in U" :key="n" :value="n">{{ n }} — {{ x[n]?.meter?.scope }}</option>
          </select>
        </div>
      </div>
    </div>
    <div v-if="!gt || !J || !q" class="sk-stack">
      <BmsSkeleton layout="kpis" :n="4" />
      <BmsSkeleton layout="chart" :height="320" />
      <div class="small muted">{{ t('pm.computing') }}</div>
    </div>
    <template v-else>
      <div class="kpis" style="grid-template-columns: repeat(4, minmax(0, 1fr))">
        <div class="kpi" :class="q.quality === 'good' ? 'b-ok' : 'b-offline'">
          <span class="k-l">Instantaneous power</span>
          <span class="k-v">
            <template v-if="q.quality === 'good'">{{ b(q, 1) }}</template>
            <i v-else style="color: var(--st-stale)">{{ b(q, 1) }}</i>
            <span class="u">kW</span>
          </span>
          <span class="k-s">
            <template v-if="q.current">{{ t('pm.kwNow') }}</template>
            <BmsVqTag v-else :state="q" label="Instantaneous power" :val="b(q, 1)" unit="kW" />
          </span>
        </div>
        <div v-for="n in ['today', 'month']" :key="n" class="kpi" :class="vt(J[n])">
          <span class="k-l">{{ t(n === 'today' ? 'pm.usedToday' : 'pm.usedMonth') }}</span>
          <span class="k-v">
            {{ b(J[n]?.kwh, 1) }}<span class="u">kWh</span>
          </span>
          <span class="k-s">
            <span v-if="J[n] &amp;&amp; !J[n].hasEstimate &amp;&amp; !J[n].hasMissing" class="st st-ok">
              <IconCheckCircle class="ic" aria-hidden="true" />{{ t('pm.allMeasured') }}</span>
            <span v-else-if="J[n]" class="st st-warn">
              <IconWarn class="ic" aria-hidden="true" />{{ t('pm.measuredPct', { p: Math.round(J[n].completeness * 100) }) }}<template v-if="J[n].hasEstimate"> · {{ t('pm.hasEst') }}</template>
              <template v-if="J[n].hasMissing"> · {{ t('pm.hasMissing') }}</template>
            </span>
          </span>
        </div>
        <div class="kpi">
          <span class="k-l">{{ t('pm.todayVsYd', { h: fe(Y.hNow) }) }}</span>
          <span class="k-v">
            <span v-if="Y.dch == null">—</span>
            <span v-else :style="{ color: Y.dch > 0 ? 'var(--st-warn)' : 'var(--st-ok)' }">{{ Y.dch > 0 ? '+' : '' }}{{ b(Y.dch, 1) }}%</span>
          </span>
          <span class="k-s">
            <span>
              {{ b(Y.today?.kwh, 0) }} vs {{ b(Y.yd?.kwh, 0) }} kWh · {{ t('pm.monVsPrev', { d: Y.lastDay }) }} <b class="mono">
                <span v-if="Y.mch == null">—</span>
                <span v-else :style="{ color: Y.mch > 0 ? 'var(--st-warn)' : 'var(--st-ok)' }">{{ Y.mch > 0 ? '+' : '' }}{{ b(Y.mch, 1) }}%</span>
              </b>
            </span>
          </span>
        </div>
      </div>
      <div class="en-grid fill-row fit-2r">
        <section class="card span-8 fill">
          <div class="card-h">
            <h2>{{ X.title }}</h2>
            <span class="tag">{{ W.id }} · {{ W.meter?.scope }}</span>
            <div class="seg sm right">
              <button type="button" :aria-pressed="B.mode === 'hour'" @click="B.mode = 'hour'">{{ t('pm.hourly') }}</button>
              <button type="button" :aria-pressed="B.mode === 'day'" @click="B.mode = 'day'">{{ t('pm.daily') }}</button>
            </div>
          </div>
          <div class="card-b fx-col fit-h">
            <BmsChart v-if="Z" :spec="Z" :height="120" fill />
            <BmsSkeleton v-else layout="chart" bare :height="280" />
            <div class="chart-legend" style="margin-top: 8px">
              <span>
                <span class="sw box" style="background: var(--ch-1)"></span>{{ t('pm.lg.measured') }}</span>
              <span>
                <span
                  class="sw box"
                  style="background: repeating-linear-gradient(45deg, var(--ch-1) 0 2px, transparent 2px 5px); border: 1px solid var(--ch-1)"
                ></span>{{ t('pm.lg.est') }}</span>
              <span>
                <span
                  class="sw box"
                  style="background: repeating-linear-gradient(-45deg, var(--st-stale) 0 2px, transparent 2px 5px); border: 1px solid var(--st-stale)"
                ></span>{{ t('pm.lg.reset') }}</span>
              <span>
                <span class="sw box" style="background: var(--ch-1); opacity: 0.45"></span>{{ B.mode === 'hour' ? t('pm.lg.curHour') : t('pm.lg.today') }}</span>
              <span>
                <b style="color: var(--st-unknown)">×</b> {{ t('pm.lg.noData') }}</span>
              <span>
                <span class="sw" style="background: var(--ch-4)"></span>{{ X.cmpLabel }}</span>
            </div>
          </div>
        </section>
        <section class="card span-4 fill">
          <div class="card-h">
            <h2>{{ t('pm.treeTitle') }}</h2>
          </div>
          <div class="card-b scroll-y fit-h">
            <template v-if="Q">
              <div class="meter-tree">
                <button
                  type="button"
                  class="mt-node"
                  :style="B.scope === 'DPM-01' ? 'width:100%;text-align:left;border-color:var(--accent);background:var(--accent-weak)' : 'width:100%;text-align:left'"
                  @click="B.scope = 'DPM-01'"
                >
                  <IconMeter class="ic ic-sm" aria-hidden="true" />
                  <span class="grow">
                    <b class="mono">{{ S }}</b> {{ x[S]?.name }}<div class="small muted">{{ x[S]?.meter?.scope }}</div>
                  </span>
                  <span class="mono nowrap">{{ b(Q.main.today?.kwh, 1) }} kWh{{ $(Q.main.today) }}</span>
                </button>
                <div class="mt-children" style="max-height: 420px; overflow: auto">
                  <button
                    v-for="r in Q.subs"
                    :key="r.d.id"
                    type="button"
                    class="mt-node"
                    :style="B.scope === r.d.id ? 'width:100%;text-align:left;border-color:var(--accent);background:var(--accent-weak)' : 'width:100%;text-align:left'"
                    @click="B.scope = r.d.id"
                  >
                    <IconMeter class="ic ic-sm" aria-hidden="true" />
                    <span class="grow">
                      <b class="mono">{{ r.d.id }}</b> {{ r.d.name }}<div class="small muted">{{ r.d.meter?.scope }}</div>
                    </span>
                    <span class="mono nowrap">{{ b(r.s?.today?.kwh, 1) }} kWh{{ $(r.s?.today) }}</span>
                  </button>
                  <div class="mt-node virtual">
                    <IconInfo class="ic ic-sm" aria-hidden="true" />
                    <span class="grow">
                      {{ t('pm.unmetered') }}<div class="small muted">{{ t('pm.unmeteredSub', { main: S, n: H.length }) }}</div>
                    </span>
                    <span class="mono nowrap">{{ b(Q.unmetT, 1) }} kWh{{ Q.unmetEst ? ' *' : '' }}</span>
                  </div>
                </div>
              </div>
              <div class="note" style="margin-top: 10px">
                <IconInfo class="ic" aria-hidden="true" />
                <div>
                  <b>{{ t('pm.scopeNoteTitle') }}</b> {{ t('pm.scopeNote1') }} <b>{{ t('pm.scopeNote2', { main: S }) }}</b> {{ t('pm.scopeNote3', { main: S }) }} <template v-if="Q.unmetEst">
                    <br>{{ t('pm.estNote') }}</template>
                </div>
              </div>
            </template>
            <BmsSkeleton v-else layout="table" :rows="7" :cols="2" />
          </div>
        </section>
        <section class="card span-8 fill pm-tbl">
          <AcOpsTable
            :title="t('pm.byMeter')"
            :columns="wt"
            :rows="xt"
            :row-key="e => e.id"
            clickable
            @row="z.openFp($event.id)"
          >
            <template #cell-today="{ row }">{{ b(row.s?.today?.kwh, 1) }}</template>
            <template #cell-month="{ row: n }">{{ b(n.s?.month?.kwh, 1) }}</template>
            <template #cell-measured="{ row: e }">{{ e.s?.month ? Math.round(e.s.month.completeness * 100) : 0 }}%</template>
            <template #cell-notes="{ row: e }">
              <span class="small">{{ e.notes }}</span>
            </template>
          </AcOpsTable>
        </section>
        <section class="card span-4 fill">
          <div class="card-h">
            <h2>{{ t('pm.defs') }}</h2>
          </div>
          <div class="card-b scroll-y fit-h">
            <div class="def-list">
              <div>
                <b>kW</b>
                <span>{{ t('pm.def.kw') }}</span>
              </div>
              <div>
                <b>Reading (kWh)</b>
                <span>{{ t('pm.def.reading', { v: b(St, 1) }) }}</span>
              </div>
              <div>
                <b>Consumption (kWh)</b>
                <span>{{ t('pm.def.consumption') }}</span>
              </div>
              <div>
                <b>{{ t('pm.def.estTitle') }}</b>
                <span>{{ t('pm.def.est') }}</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </template>
  </div>
</template>
