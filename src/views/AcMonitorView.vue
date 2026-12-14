<script>
var rt = {
    class: 'hs-v',
  },
  st = {
    class: 'hs-s',
  },
  on = {
    title: 'Fan',
  },
  On = {
    class: 'row wrap',
    style: {
      gap: '8px',
      'margin-bottom': '8px',
    },
  },
  j = 2
</script>

<script setup>
import { computed, ref, watch } from 'vue'
import AcTemperatureHistory from './AcTemperatureHistory.vue'
import BmsChart from '../components/bms/BmsChart.vue'
import BmsQualityChip from '../components/bms/BmsQualityChip.vue'
import BmsRangeBar from '../components/bms/BmsRangeBar.vue'
import BmsSkeleton from '../components/bms/BmsSkeleton.vue'
import BmsStatusChip from '../components/bms/BmsStatusChip.vue'
import AcOpsTable from '../components/common/AcOpsTable.vue'
import {
  IconAc,
  IconCheck,
  IconCheckCircle,
  IconClock,
  IconDroplet,
  IconEnergy,
  IconFan,
  IconFloor,
  IconGroup,
  IconList,
  IconLock,
  IconMinus,
  IconNetwork,
  IconOverview,
  IconPlus,
  IconRotate,
  IconSearch_ as IconSearch,
  IconSiren,
  IconSnow,
  IconSun,
  IconTemp,
  IconTrend,
  IconUnknown,
  IconUser,
  IconWarn,
  IconXCircle,
} from '../components/icons.js'
import { useBmsActions } from '../composables/useBmsActions.js'
import { useI18n } from '../composables/useI18n.js'
import { useToast } from '../composables/useToast.js'
import { _ as Ce, c as O, he as we, q as E, te as Se, ue as k, w as D } from '../lib/bms.js'
import { D as Ve } from '../lib/bmsRange.js'
import { Xl as Re, cu as Oe, lu as Le, su as Ee } from '../lib/bmsStatus.js'
import { useBms, useBmsPermissions, useBmsUiStore } from '../stores/bms.js'
import { useBmsDataStore } from '../stores/bmsData.js'
const In = {
  cool: IconSnow,
  dry: IconDroplet,
  fan: IconFan,
  auto: IconRotate,
  heat: IconSun,
}
const { t } = useI18n()
const { snapshot, model, bt: F, tk, tr: L, areaName } = useBms()
const z = useBmsUiStore()
const B = z.hv
const V = useBmsActions()
const H = useBmsPermissions()
const Ln = useBmsDataStore()
const U = useToast()
const W = Ce.filter((e) => e.type === 'ac')
const G = computed(() => snapshot.value?.gateway.connected ?? true)
const K = ref(Date.now())
watch(
  () => snapshot.value?.at,
  () => (K.value = Date.now()),
)
function Rn(e) {
  const t_ = snapshot.value
  const n = model.value.state(e.id)
  const r = t_.devices[e.id]?.values ?? {}
  const i = Se[e.profile]
  const a = i.roomTemp.read !== false && r.roomTemp != null
  const o = a && r.power && n.current ? r.roomTemp - r.setpoint : null
  const s = ['offline', 'fault'].includes(n.status)
  const c = o != null && o > j
  const l = z.draftFor(t_, e.id)
  const u = z.changesOf(t_, e.id)
  return {
    d: e,
    st: n,
    v: r,
    prof: i,
    hasRoom: a,
    delta: o,
    bad: s,
    out: c,
    cmd: t_.commands[e.id],
    stale: n.quality !== 'good',
    block: V.controlBlock(e.id),
    draft: l,
    changes: u,
  }
}
function zn(e, t_2) {
  return t_2 === 'on'
    ? e.st.current && !!e.v.power && !e.bad
    : t_2 === 'off'
      ? e.st.current && !e.v.power && !e.bad
      : t_2 === 'out'
        ? e.out
        : t_2 === 'bad'
          ? e.bad
          : t_2 !== 'unk' || (!e.st.current && !e.bad)
}
const q = (e) => (e.delta == null ? 'na' : e.delta > j ? 'hot' : 'ok')
const Bn = (e) => `${e > 0 ? '+' : ''}${E(e, 1)}`
const Vn = computed(() => (snapshot.value && model.value ? W.map(Rn) : []))
const J = computed(() => Vn.value.filter((e) => B.floor === 'all' || e.d.floorId === B.floor))
const Y = computed(() => J.value.filter((e) => zn(e, B.filter)))
const Hn = computed(() => [
  {
    key: 'id',
    label: 'ID',
    text: (e) => e.d.id,
  },
  {
    key: 'name',
    label: t('hvac.col.name'),
    text: (e) => e.d.name,
  },
  {
    key: 'area',
    label: t('hvac.col.area'),
    text: (e) => areaName(e.d.areaId),
  },
  {
    key: 'status',
    label: t('hvac.col.status'),
    text: (e) => L(`bms.status.${e.st.status}`),
  },
  {
    key: 'mode',
    label: 'Mode',
    text: (e) => (e.v.mode ? tk(`bms.acMode.${e.v.mode}`, e.v.mode) : '—'),
  },
  {
    key: 'fan',
    label: 'Fan',
    text: (e) => (e.v.fan ? tk(`fp.fan.${e.v.fan}`, e.v.fan) : '—'),
  },
  {
    key: 'sp',
    label: 'SP °C',
    num: true,
    text: (e) => e.v.setpoint ?? '',
  },
  {
    key: 'room',
    label: t('hvac.col.room'),
    num: true,
    text: (e) => (e.hasRoom ? (e.v.roomTemp ?? '') : ''),
  },
  {
    key: 'delta',
    label: 'Δ',
    num: true,
    text: (e) => e.delta ?? '',
  },
  {
    key: 'source',
    label: t('hvac.col.source'),
    text: (e) => e.v.source || '—',
  },
  {
    key: 'fault',
    label: 'Fault',
    text: (e) => e.v.fault || '—',
  },
  {
    key: 'data',
    label: t('hvac.col.data'),
    text: (e) => e.st.quality,
  },
])
const Un = computed(() => [...B.sel].filter((e) => D[e]))
function Wn(e) {
  B.sel.clear()
  e.forEach((e) => B.sel.add(e))
}
const X = computed(() => {
  const e = Vn.value
  const t_3 = e.filter((e) => e.st.current && e.v.power && !e.bad).length
  const n = e.filter((e) => !e.st.current && e.st.status !== 'offline')
  const r = n.filter((e) => e.v.power).length
  const i = n.reduce((e, t_4) => Math.max(e, t_4.st.lastTs || 0), 0)
  const a = e.filter((e) => e.hasRoom && e.st.current).map((e) => e.v.roomTemp)
  const o = a.length ? a.reduce((e, t_5) => e + t_5, 0) / a.length : null
  const s = e.filter((e) => e.out).length
  const c = e.filter((e) => e.bad)
  const l = ['DPM-06', 'DPM-07'].map((e) => model.value.state(e))
  const u = l.reduce((e, t_6) => e + (typeof t_6.value == 'number' ? t_6.value : 0), 0)
  const d = l.find((e) => !e.current)
  const f = snapshot.value?.paths.DIII?.ownDown ? 'offline' : G.value ? 'normal' : 'unknown'
  return {
    n: e.length,
    run: t_3,
    unk: n,
    lastRun: r,
    lastTs: i,
    temps: a,
    avg: o,
    outN: s,
    badList: c,
    badN: c.length,
    kw: u,
    kwLkSt: d,
    diii: f,
  }
})
const Gn = computed(() =>
  X.value.kwLkSt ? Le(X.value.kwLkSt, G.value, t('hvac.kpi.power'), E(X.value.kw, 1), 'kW', L) : '',
)
const Kn = computed(() => (X.value.kwLkSt ? Oe(Ee(X.value.kwLkSt, G.value), L) : ''))
const qn = ['all', 'on', 'off', 'out', 'bad', 'unk']
const Jn = (e) => J.value.filter((t_7) => zn(t_7, e)).length
const Yn = computed(() => [...B.sel].filter((e) => D[e]).length)
const Xn = computed(() => Y.value.length > 0 && Y.value.every((e) => B.sel.has(e.d.id)))
function Zn(e, t_8) {
  if (t_8) {
    B.sel.add(e)
  } else B.sel.delete(e)
}
function Qn() {
  const e = Y.value.map((e) => e.d.id)
  if (Xn.value) {
    e.forEach((e) => B.sel.delete(e))
  } else e.forEach((e) => B.sel.add(e))
}
function $n() {
  if (!H.canControl()) return U.error(t('bms.reason.noPermission'))
  z.openGroup([...B.sel].filter((e) => D[e]))
}
const er = computed(() =>
  (B.floor === 'all' ? O : O.filter((e) => e.id === B.floor))
    .map((e) => ({
      f: e,
      xs: Y.value.filter((t_9) => t_9.d.floorId === e.id),
    }))
    .filter((e) => e.xs.length),
)
function tr(e, t_10) {
  if (e.block) return U.error(e.block)
  const n = e.prof.setpoint
  const r = e.draft.setpoint ?? n.min
  z.setDraft(e.d.id, {
    setpoint: we(Math.round((r + t_10 * n.step) * 10) / 10, n.min, n.max),
  })
}
function nr(e) {
  if (e.block) return U.error(e.block)
  z.setDraft(e.d.id, {
    power: !e.draft.power,
  })
}
function Z(e) {
  const t_11 = e.cmd
  if (!t_11) return null
  const n = t_11.finishedAt ? Date.parse(t_11.finishedAt) : 0
  const r = K.value - n
  return t_11.status === 'sending' || t_11.status === 'pending'
    ? {
        kind: 'pend',
      }
    : t_11.status === 'confirmed' && r < 6000
      ? {
          kind: 'ok',
          fresh: r < 2500,
        }
      : (t_11.status === 'failed' || t_11.status === 'timeout') && r < 15000
        ? {
            kind: 'fail',
            fresh: r < 2500,
            timeout: t_11.status === 'timeout',
            reason: t_11.reason ? F(t_11.reason) : '',
          }
        : null
}
const Q = (e) => ((we(e, 18, 32) - 18) / 14) * 100
const rr = computed(() =>
  J.value
    .filter((e) => e.hasRoom)
    .sort((e, t_12) => (t_12.delta ?? -99) - (e.delta ?? -99))
    .map((e) => {
      const t_13 = e.v.setpoint
      const n = e.v.roomTemp
      return {
        x: e,
        sp: t_13,
        rt: n,
        a: Math.min(Q(t_13), Q(n)),
        b: Math.max(Q(t_13), Q(n)),
        title: `${e.d.name} · SP ${E(t_13, 1)} · Room ${E(n, 1)}${e.st.current ? '' : ' · ' + F(e.st.detail)}`,
      }
    }),
)
const historyOpen = ref(false)
function showHistory(id) {
  B.trend = id
  historyOpen.value = true
}
const supportsRoom = computed(() => Se[D[B.trend].profile].roomTemp.read !== false)
const ir = ['1h', '8h', '24h', '7d', '30d', 'custom']
if (!ir.includes(B.preset)) B.preset = '24h'
const $ = computed(() => {
  const e = Ve(B, 'clock', 0, K.value)
  return {
    ...e,
    step: k * ( {'1h': 1, '8h': 1, '24h': 5, '7d': 30, '30d': 120}[B.preset]
      ?? Math.max(1, Math.ceil((e.to - e.from) / 360 / k)) ),
  }
})
const ar = computed(() => {
  if (!supportsRoom.value) return { rt: [], sp: [], pw: [] }
  const e = (e) => Ln.hist(B.trend, e, $.value.from, $.value.to, $.value.step)
  return {
    rt: e('roomTemp'),
    sp: e('setpoint'),
    pw: e('power'),
  }
})
const or = computed(() => {
  const e = ar.value
  return !e.rt || !e.sp || !e.pw
    ? null
    : {
        kind: 'line',
        key: `hv-${B.trend}-${B.preset === 'custom' ? [B.dFrom, B.tFrom, B.dTo, B.tTo].join('-') : B.preset}`,
        from: $.value.from,
        to: $.value.to,
        area: true,
        aria: `${B.trend} Room temp vs Setpoint`,
        series: [
          {
            name: t('hvac.roomHistory'),
            unit: '°C',
            color: 'var(--ch-1)',
            points: e.rt,
          },
          {
            name: t('hvac.target'),
            unit: '°C',
            color: 'var(--ch-4)',
            step: true,
            dash: true,
            points: e.sp,
          },
          {
            name: 'On/Off',
            unit: 'On/Off',
            color: 'var(--st-run)',
            step: true,
            points: e.pw,
          },
        ],
      }
})
</script>

<template>
  <div class="pg-fit">
    <div class="page-head">
      <div>
        <h1>{{ t(historyOpen ? 'hvac.history' : 'hvac.title') }}</h1>
        <p v-if="historyOpen">{{t('topbar.simulated')}} · {{t('bms.timezone')}}</p>
        <p v-else>
          {{ t('hvac.sub', { n: W.length }) }}<span data-demo-only=""> · </span>
          <span class="tag mock">{{ t('topbar.simulated') }}</span>
        </p>
      </div>
      <div class="right row wrap">
        <button type="button" class="btn history-toggle" :class="{'btn-primary': !historyOpen}" @click="historyOpen = !historyOpen">
          <IconTrend class="ic ic-sm" aria-hidden="true" />{{ t(historyOpen ? 'hvac.back' : 'hvac.history') }}
        </button>
        <button v-if="!historyOpen" type="button" class="btn" @click="V.gotoPath('/monitoring/floor-plan')">
          <IconFloor class="ic ic-sm" aria-hidden="true" />{{ t('hvac.plan2d') }}</button>
      </div>
    </div>
    <AcTemperatureHistory v-if="historyOpen && snapshot && model" :state="B" :units="W" :presets="ir"
      :now="K" :supported="supportsRoom" :spec="or" :step-minutes="$.step / k" />
    <template v-else-if="snapshot &amp;&amp; model">
      <section class="card hv-stats" :aria-label="t('hvac.title')">
        <div class="hs" :class="X.unk.length ? 'k-unknown' : X.badN ? 'k-warn' : 'k-ok'">
          <span class="hs-l">
            <IconAc class="ic ic-sm" aria-hidden="true" />{{ t('hvac.kpi.on') }}</span>
          <span class="hs-v">
            {{ X.unk.length === X.n ? '—' : X.run }}<small>/ {{ X.n }}</small>
          </span>
          <span class="hs-bar" aria-hidden="true">
            <i :style="{ flex: X.run, background: 'var(--st-run)' }"></i>
            <i :style="{ flex: Math.max(0, X.n - X.run - X.badN - X.unk.length), background: 'var(--st-off-bd)' }"></i>
            <i :style="{ flex: X.badN, background: 'var(--st-alarm)' }"></i>
            <i :style="{ flex: X.unk.length, background: 'var(--st-stale)' }"></i>
          </span>
          <span class="hs-s">
            <span v-if="X.unk.length" class="lk-cur">
              <IconUnknown class="ic ic-sm" aria-hidden="true" />{{ t('hvac.unknown') }} <b>{{ X.unk.length }}</b>
            </span>
            <template v-else>
              On {{ X.run }} · Off {{ X.n - X.run - X.badN }}<template v-if="X.badN"> · Fault {{ X.badN }}</template>
            </template>
          </span>
        </div>
        <div class="hs" :class="X.temps.length ? 'k-ok' : 'k-unknown'">
          <span class="hs-l">
            <IconTemp class="ic ic-sm" aria-hidden="true" />{{ t('hvac.kpi.avg') }}</span>
          <span class="hs-v">
            {{ X.avg == null ? '—' : E(X.avg, 1) }}<small>°C</small>
          </span>
          <span class="hs-s">
            <template v-if="X.temps.length">
              {{ E(Math.min(...X.temps), 1) }} – {{ E(Math.max(...X.temps), 1) }} °C<template v-if="X.unk.length"> · {{ t('hvac.fromN', { n: X.temps.length }) }}</template>
            </template>
            <template v-else>{{ t('hvac.noCurrent') }}</template>
          </span>
        </div>
        <div class="hs" :class="X.outN ? 'k-warn' : 'k-ok'">
          <span class="hs-l">
            <IconWarn class="ic ic-sm" aria-hidden="true" />{{ t('hvac.kpi.out', { band: E(j, 1) }) }}</span>
          <span class="hs-v">
            {{ X.outN }}<small>{{ t('hvac.units') }}</small>
          </span>
          <span class="hs-s">{{ t('hvac.vsSp') }}</span>
        </div>
        <div class="hs" :class="X.badN ? 'k-alarm' : X.unk.length ? 'k-unknown' : 'k-ok'">
          <span class="hs-l">
            <IconSiren class="ic ic-sm" aria-hidden="true" />Fault / Offline</span>
          <span class="hs-v">
            {{ X.badN }}<small>{{ t('hvac.units') }}</small>
          </span>
          <span class="hs-s">
            <template v-if="X.badN">
              <button v-for="n in X.badList" :key="n.d.id" type="button" class="cellbtn mono" @click="z.openFp(n.d.id)">{{ n.d.id }}</button>
            </template>
            <span v-else-if="X.unk.length" class="lk-cur">
              <IconUnknown class="ic ic-sm" aria-hidden="true" />{{ t('hvac.unknownN', { n: X.unk.length }) }}</span>
            <template v-else>{{ t('hvac.none') }}</template>
          </span>
        </div>
        <div class="hs" :class="X.kwLkSt ? 'k-unknown' : 'k-ok'">
          <span class="hs-l">
            <IconEnergy class="ic ic-sm" aria-hidden="true" />{{ t('hvac.kpi.power') }}</span>
          <span class="hs-v">
            <span :class="{ &quot;is-stale-t&quot;: X.kwLkSt }">{{ E(X.kw, 1) }}</span>
            <small>kW</small>
          </span>
          <span class="hs-s">
            <span v-if="X.kwLkSt" class="lk-last" :title="Gn">
              <IconClock class="ic ic-sm" aria-hidden="true" />{{ Kn }}</span>
            <template v-else>{{ t('hvac.nowMeters') }}</template>
          </span>
        </div>
        <div class="hs" :class="X.diii === 'normal' ? 'k-ok' : 'k-alarm'">
          <span class="hs-l">
            <IconNetwork class="ic ic-sm" aria-hidden="true" />Daikin BACnet</span>
          <span class="hs-v">
            <i class="hs-dot"></i>{{ X.diii === 'normal' ? 'Online' : 'Offline' }}</span>
          <span class="hs-s">{{ X.diii === 'normal' ? t('hvac.controllable') : t('hvac.notControllable') }}</span>
        </div>
      </section>
      <template v-if="H.canControl()"></template>
      <div v-else class="note">
        <IconLock class="ic" aria-hidden="true" />
        <div>{{ t('bms.reason.noPermission') }}</div>
      </div>
      <div class="hv-grid fill-row">
        <section class="card hv-main fill">
          <div class="card-h">
            <div class="hv-bar">
              <div class="seg sm" role="group" :aria-label="t('hvac.floorAria')">
                <button type="button" :aria-pressed="B.floor === 'all'" @click="B.floor = 'all'">{{ t('hvac.allFloors') }}</button>
                <button v-for="n in O" :key="n.id" type="button" :aria-pressed="B.floor === n.id" @click="B.floor = n.id">{{ n.name }}</button>
              </div>
              <div class="chips">
                <button
                  v-for="n in qn"
                  :key="n"
                  type="button"
                  class="chip"
                  :class="{ on: B.filter === n }"
                  :aria-pressed="B.filter === n"
                  @click="B.filter = n"
                >
                  {{ t(`hvac.f.${n}`) }}<span class="cnt">{{ Jn(n) }}</span>
                </button>
              </div>
              <span class="right row wrap" style="gap: 8px">
                <button type="button" class="btn btn-sm" @click="Qn">
                  <IconCheck class="ic ic-sm" aria-hidden="true" />{{ Xn ? t('hvac.unselect') : t('hvac.selectShown') }}</button>
                <button type="button" class="btn btn-sm btn-primary" :disabled="!Yn" @click="$n">
                  <IconGroup class="ic ic-sm" aria-hidden="true" />{{ t('hvac.group', { n: Yn }) }}</button>
                <div class="seg sm" role="group" :aria-label="t('hvac.viewAria')">
                  <button type="button" :aria-pressed="B.view === 'cards'" @click="B.view = 'cards'">
                    <IconOverview class="ic ic-sm" aria-hidden="true" />{{ t('hvac.cards') }}</button>
                  <button type="button" :aria-pressed="B.view === 'table'" @click="B.view = 'table'">
                    <IconList class="ic ic-sm" aria-hidden="true" />{{ t('hvac.table') }}</button>
                </div>
              </span>
            </div>
          </div>
          <div class="card-b scroll-y hv-body">
            <template v-if="Y.length">
              <div v-if="B.view === 'table'" class="hv-tblw">
                <AcOpsTable
                  :title="t('hvac.title')"
                  :columns="Hn"
                  :rows="Y"
                  :row-key="e => e.d.id"
                  select="multi"
                  :row-class="e => ({ &quot;row-out&quot;: e.out })"
                  v-model:selected="Un"
                >
                  <template #cell-id="{ row }">
                    <button type="button" class="cellbtn mono" @click.stop="z.openFp(row.d.id)">{{ row.d.id }}</button>
                  </template>
                  <template #cell-area="{ row: n }">
                    <span class="small">{{ areaName(n.d.areaId) }}</span>
                  </template>
                  <template #cell-status="{ row: t_22 }">
                    <BmsStatusChip :status="t_22.st.status" :label="t_22.st.status === 'running' ? t('hvac.on') : undefined" />
                  </template>
                  <template #cell-sp="{ row: n }">
                    <span class="mono">{{ E(n.v.setpoint, 1) }}</span>
                  </template>
                  <template #cell-room="{ row: n }">
                    <span class="mono" :class="{ &quot;is-stale-t&quot;: n.stale }">{{ n.hasRoom ? E(n.v.roomTemp, 1) : '—' }}</span>
                  </template>
                  <template #cell-delta="{ row: e }">
                    <span class="dpill mono" :class="q(e)">{{ e.delta == null ? '—' : Bn(e.delta) }}</span>
                  </template>
                  <template #cell-source="{ row: e }">
                    <span class="small">{{ e.v.source || '—' }}</span>
                  </template>
                  <template #cell-fault="{ row: e }">
                    <span class="small" :class="e.v.fault ? 'c-alarm' : 'muted'">{{ e.v.fault || '—' }}</span>
                  </template>
                  <template #cell-data="{ row: e }">
                    <BmsQualityChip :quality="e.st.quality" compact />
                  </template>
                </AcOpsTable>
              </div>
              <template v-else>
                <div v-for="i in er" :key="i.f.id" class="hv-floor">
                  <h3 class="hv-fh">
                    <IconFloor class="ic ic-sm" aria-hidden="true" /> {{ i.f.name }} <span class="pill-n z">{{ i.xs.length }}</span>
                  </h3>
                  <div class="hv-cards hv-cards2">
                    <article
                      v-for="i in i.xs"
                      :key="i.d.id"
                      class="hvc2"
                      :class="[`st-${Re(i.st.status)}`, `d-${q(i)}`, { &quot;is-out&quot;: i.out, &quot;is-sel&quot;: B.sel.has(i.d.id), &quot;is-stale&quot;: i.stale, &quot;is-on&quot;: i.v.power &amp;&amp; !i.bad }]"
                    >
                      <header>
                        <label class="hvc-chk">
                          <input
                            type="checkbox"
                            :checked="B.sel.has(i.d.id)"
                            :aria-label="t('hvac.selectId', { id: i.d.id })"
                            @change="Zn(i.d.id, $event.target.checked)"
                          >
                        </label>
                        <button type="button" class="hvc-t" :title="i.d.name" @click="z.openFp(i.d.id)">
                          <b class="mono">{{ i.d.id }}</b>
                          <span class="ell">{{ i.d.name }}</span>
                        </button>
                        <button v-if="i.hasRoom" type="button" class="icon-btn sm unit-history"
                          :aria-label="i.d.id + ' · ' + t('hvac.history')" :title="t('hvac.history')" @click="showHistory(i.d.id)">
                          <IconTrend class="ic ic-sm" aria-hidden="true" />
                        </button>
                        <BmsStatusChip :status="i.st.status" :label="i.st.status === 'running' ? t('hvac.on') : undefined" />
                      </header>
                      <div class="hvc2-b">
                        <div class="hvc2-rt" :class="q(i)">
                          <template v-if="i.hasRoom">
                            <span :class="{ &quot;is-stale-t&quot;: i.stale }">{{ E(i.v.roomTemp, 1) }}</span>
                            <small>°C</small>
                          </template>
                          <span v-else class="muted small">{{ t('hvac.noRoom') }}</span>
                          <template v-if="i.delta == null"></template>
                          <em v-else class="hvc2-d">Δ {{ Bn(i.delta) }}</em>
                        </div>
                        <div class="hvc2-sp">
                          <span class="hvc2-k">Setpoint</span>
                          <span class="row">
                            <button
                              v-if="i.prof.setpoint.write"
                              type="button"
                              class="icon-btn sm"
                              :disabled="!!i.block"
                              :aria-label="t('hvac.spDown')"
                              @click="tr(i, -1)"
                            >
                              <IconMinus class="ic ic-sm" aria-hidden="true" />
                            </button>
                            <b class="mono" :class="{ dirty: 'setpoint' in i.changes }" :title="i.prof.setpoint.write ? undefined : t('fp.ac.spReadOnly')">{{ E(i.draft.setpoint, 1) }}°</b>
                            <button
                              v-if="i.prof.setpoint.write"
                              type="button"
                              class="icon-btn sm"
                              :disabled="!!i.block"
                              :aria-label="t('hvac.spUp')"
                              @click="tr(i, 1)"
                            >
                              <IconPlus class="ic ic-sm" aria-hidden="true" />
                            </button>
                          </span>
                        </div>
                      </div>
                      <div class="hvc2-track" aria-hidden="true">
                        <i
                          class="t-band"
                          :style="{ left: `${Q(i.draft.setpoint ?? 0)}%`, width: `${Q((i.draft.setpoint ?? 0) + j) - Q(i.draft.setpoint ?? 0)}%` }"
                        ></i>
                        <i class="t-sp" :style="{ left: `${Q(i.draft.setpoint ?? 0)}%` }"></i>
                        <i
                          v-if="i.hasRoom"
                          class="t-rt"
                          :class="i.v.power ? q(i) : 'off'"
                          :style="{ left: `${Q(i.v.roomTemp ?? 0)}%` }"
                        ></i>
                      </div>
                      <div class="hvc2-meta">
                        <span title="Mode">
                          <component :is="In[i.v.mode] ?? IconSnow" class="ic ic-sm" aria-hidden="true" />{{ i.v.mode ? tk(`bms.acMode.${i.v.mode}`, i.v.mode) : '—' }}</span>
                        <span title="Fan">
                          <IconFan class="ic ic-sm" aria-hidden="true" />{{ i.v.fan ? tk(`fp.fan.${i.v.fan}`, i.v.fan) : '—' }}</span>
                        <button
                          type="button"
                          class="pw-sw"
                          :class="{ on: i.draft.power, dirty: 'power' in i.changes }"
                          role="switch"
                          :aria-checked="!!i.draft.power"
                          :disabled="!!i.block"
                          :aria-label="t('hvac.pwAria', { id: i.d.id })"
                          @click="nr(i)"
                        >
                          <i></i>
                          <span>{{ i.draft.power ? 'ON' : 'OFF' }}</span>
                        </button>
                      </div>
                      <footer>
                        <span v-if="i.v.fault" class="c-alarm ell">
                          <IconSiren class="ic ic-sm" aria-hidden="true" />{{ i.v.fault }}</span>
                        <span v-else class="muted ell">
                          <IconUser v-if="i.v.source === 'Manual override'" class="ic ic-sm" aria-hidden="true" />
                          <IconClock v-else class="ic ic-sm" aria-hidden="true" />{{ i.v.source || '—' }}</span>
                        <span v-if="Object.keys(i.changes).length" class="right row">
                          <button type="button" class="btn btn-sm" @click="z.clearDraft(i.d.id)">{{ t('common.cancel') }}</button>
                          <button type="button" class="btn btn-sm btn-primary" @click="V.sendDraft(i.d.id)">{{ t('hvac.send') }}</button>
                        </span>
                        <template v-else-if="Z(i)">
                          <span v-if="Z(i).kind === 'pend'" class="right cmd-p">
                            <span class="spin"></span>{{ t('hvac.readback') }}</span>
                          <span v-else-if="Z(i).kind === 'ok'" class="right cmd-ok" :class="{ fresh: Z(i).fresh }">
                            <IconCheckCircle class="ic ic-sm" aria-hidden="true" />{{ t('hvac.confirmed') }}</span>
                          <span v-else class="right cmd-f" :class="{ fresh: Z(i).fresh }" :title="Z(i).reason">
                            <IconXCircle class="ic ic-sm" aria-hidden="true" />{{ Z(i).timeout ? 'Timeout' : 'Failed' }}</span>
                        </template>
                        <span v-else-if="i.block &amp;&amp; H.canControl()" class="right small muted ell" :title="i.block">
                          <IconLock class="ic ic-sm" aria-hidden="true" />{{ t('hvac.blocked') }}</span>
                      </footer>
                    </article>
                  </div>
                </div>
              </template>
            </template>
            <div v-else class="empty">
              <IconAc class="ic" aria-hidden="true" />
              <b>{{ t('hvac.noMatch') }}</b>
              <span></span>
            </div>
          </div>
        </section>
        <div class="stack hv-side scroll-y">
          <section class="card fill hv-spread">
            <div class="card-h">
              <h2>
                <IconTemp class="ic ic-sm" aria-hidden="true" /> {{ t('hvac.spreadTitle') }}</h2>
              <span class="small muted right">{{ t('hvac.spreadHint') }}</span>
            </div>
            <div class="card-b scroll-y">
              <div class="dumb">
                <button
                  v-for="i in rr"
                  :key="i.x.d.id"
                  type="button"
                  class="db-row"
                  :class="{ &quot;is-lk&quot;: !i.x.st.current }"
                  :title="i.title"
                  @click="B.trend = i.x.d.id"
                >
                  <span class="mono db-id" :class="{ on: B.trend === i.x.d.id }">{{ i.x.d.id }}</span>
                  <span class="db-track">
                    <template v-if="i.x.v.power">
                      <i class="db-band" :style="{ left: `${Q(i.sp)}%`, width: `${Q(i.sp + j) - Q(i.sp)}%` }"></i>
                      <i class="db-line" :class="q(i.x)" :style="{ left: `${i.a}%`, width: `${i.b - i.a}%` }"></i>
                      <i class="db-sp" :style="{ left: `${Q(i.sp)}%` }"></i>
                    </template>
                    <i class="db-rt" :class="i.x.v.power ? q(i.x) : 'off'" :style="{ left: `${Q(i.rt)}%` }"></i>
                  </span>
                  <span class="mono small db-v" :class="{ &quot;is-stale-t&quot;: !i.x.st.current }">{{ E(i.rt, 1) }}{{ i.x.st.current ? '' : '*' }}</span>
                </button>
                <div class="db-ax">
                  <span></span>
                  <span class="db-axt">
                    <i style="left:0;">18</i>
                    <i style="left:28.57%;">22</i>
                    <i style="left:57.14%;">26</i>
                    <i style="left:85.71%;">30 °C</i>
                  </span>
                  <span></span>
                </div>
              </div>
              <div class="chart-legend" style="margin-top: 6px">
                <span>
                  <i class="lg-sp"></i>Setpoint</span>
                <span>
                  <i class="lg-rt"></i>{{ t('hvac.room') }}</span>
                <span>
                  <i class="lg-band"></i>SP … +{{ E(j, 1) }}°C</span>
              </div>
            </div>
          </section>
          <section class="card fill hv-trend">
            <div class="card-h">
              <h2>
                <IconTrend class="ic ic-sm" aria-hidden="true" />{{t('hvac.history')}}</h2>
              <button type="button" class="btn btn-sm right" @click="historyOpen = true">{{t('hvac.readings')}} ↗</button>
            </div>
            <div class="card-b hv-tr-b">
              <div class="row wrap" style="gap: 8px; margin-bottom: 8px">
                <select v-model="B.trend" class="select select-sm" :aria-label="t('hvac.pickUnit')">
                  <option v-for="e in W" :key="e.id" :value="e.id">{{ e.id }} — {{ e.name }}</option>
                </select>
                <span class="small muted">{{ D[B.trend] ? areaName(D[B.trend].areaId) : '' }}</span>
              </div>
              <BmsRangeBar :state="B" :presets="ir" mode="clock" :now="K" />
              <div class="hv-tr-c" style="margin-top: 8px">
                <p v-if="!supportsRoom" class="muted">{{ t('hvac.unsupported') }}</p>
                <template v-else-if="or">
                  <BmsChart :spec="or" :height="170" fill />
                  <div class="chart-legend" style="margin-top: 6px">
                    <span>
                      <span class="sw" style="background: var(--ch-1)"></span>{{t('hvac.roomHistory')}}</span>
                    <span>
                      <span class="sw dash" style="border-color: var(--ch-4)"></span>{{t('hvac.target')}}</span>
                    <span>
                      <span class="sw" style="background: var(--st-run)"></span>On/Off</span>
                    <span class="muted">
                      <IconSearch class="ic ic-sm" aria-hidden="true" />{{ t('hvac.dragZoom') }}</span>
                  </div>
                </template>
                <BmsSkeleton v-else layout="chart" bare :height="200" />
              </div>
            </div>
          </section>
        </div>
      </div>
    </template>
    <div v-else class="sk-stack">
      <BmsSkeleton layout="kpis" :n="6" />
      <BmsSkeleton layout="cards" :n="9" />
    </div>
  </div>
</template>
