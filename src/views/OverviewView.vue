<script>
var at = {
    class: 'mono',
  },
  st = {
    class: 'ovh-mi',
  },
  ut = {
    class: 'ovt-g',
  },
  dt = {
    key: 0,
  },
  en = {
    class: 'mono',
  },
  Zn = 25
</script>

<script setup>
import { computed, ref } from 'vue'
import { forecast, completedMonthCost } from '../lib/budget.js'
import { N as plantDate, F as monthStart } from '../lib/bms.js'
import BmsRing from '../components/bms/BmsRing.vue'
import BmsSkeleton from '../components/bms/BmsSkeleton.vue'
import BmsVqTag from '../components/bms/BmsVqTag.vue'
import {
  IconBell,
  IconCheck,
  IconCheckCircle,
  IconChevronRight,
  IconClock,
  IconCube,
  IconEnergy,
  IconFire,
  IconFlask,
  IconFloor,
  IconGauge,
  IconGroup,
  IconHourglass,
  IconLayers,
  IconLinkOff,
  IconMeter,
  IconNetwork,
  IconSearch_ as IconSearch,
  IconSolar,
  IconTrend,
  IconWarn,
  defineIcon,
} from '../components/icons.js'
import { useBmsActions } from '../composables/useBmsActions.js'
import { useI18n } from '../composables/useI18n.js'
import {
  G as ve,
  K as w,
  P as xe,
  S as k,
  Se as we,
  W as O,
  _ as E,
  c as D,
  e as ye,
  fe as Se,
  ge as Te,
  h as De,
  j as Ee,
  q as T,
  ve as be,
} from '../lib/bms.js'
import {
  Jl as M,
  Xl as N,
  Yl as F,
  au as Ae,
  cu as Ne,
  hu as je,
  lu as Ve,
  nu as Re,
  ou as We,
  pu as Me,
  su as ke,
  tu as Be,
  uu as Pe,
} from '../lib/bmsStatus.js'
import { useBms, useBmsUiStore } from '../stores/bms.js'
import { useBmsDataStore } from '../stores/bmsData.js'
import BmsSparkBars from './overview/BmsSparkBars.vue'
import OverviewMiniMap from './overview/OverviewMiniMap.vue'
const { t } = useI18n()
const { snapshot, model, tr: j, bt: ze } = useBms()
const P = useBmsUiStore()
const I = useBmsActions()
const L = useBmsDataStore()
const R = computed(() => snapshot.value)
const z = computed(() => R.value?.gateway.connected ?? true)
const Ge = computed(() =>
  model.value ? Object.fromEntries(E.map((e) => [e.id, model.value.state(e.id)])) : {},
)
const B = (e) => Ge.value[e]
const V = computed(
  () =>
    model.value?.alarmCounts() ?? {
      total: 0,
      active: 0,
      unacked: 0,
      critical: 0,
      alarm: 0,
      warning: 0,
    },
)
const H = computed(() => (R.value ? je(R.value) : []))
const U = computed(() => E.filter((e) => !B(e.id).current && B(e.id).quality === 'stale').length)
const Je = (e) => Ae(model.value, e)
const W = (e) => ke(B(e), z.value).kind === 'current'
const Ye = computed(() =>
  V.value.active
    ? [
        {
          v: V.value.critical,
          color: F.critical,
          label: 'Critical',
        },
        {
          v: V.value.alarm,
          color: F.alarm,
          label: 'Alarm',
        },
        {
          v: V.value.warning,
          color: F.warning,
          label: 'Warning',
        },
      ]
    : [
        {
          v: 1,
          color: M.ok,
          label: j('bms.status.normal'),
        },
      ],
)
const Xe = computed(() =>
  V.value.critical ? 'b-crit' : V.value.alarm ? 'b-alarm' : V.value.warning ? 'b-warn' : 'b-ok',
)
const G = computed(() => (model.value && R.value ? We(model.value, R.value) : null))
const Ze = computed(() =>
  G.value
    ? G.value.zones.filter(
        (e) => B(e.id).status === 'fire' || G.value.activeFire.some((t_) => t_.deviceId === e.id),
      )
    : [],
)
const K = computed(() => !!G.value && (G.value.status === 'fire' || G.value.activeFire.length > 0))
const Qe = computed(() =>
  K.value
    ? 'alarm'
    : G.value?.status === 'normal'
      ? 'ok'
      : G.value?.status === 'unknown'
        ? 'unknown'
        : 'warn',
)
const Qn = computed(() =>
  K.value
    ? 'b-crit'
    : G.value?.status === 'unknown'
      ? 'b-unknown'
      : G.value?.status === 'normal'
        ? 'b-ok'
        : 'b-warn',
)
const $n = computed(() =>
  K.value
    ? IconFire
    : G.value?.status === 'normal'
      ? IconCheckCircle
      : defineIcon(Be[G.value?.status ?? 'unknown']),
)
const er = computed(() =>
  K.value
    ? 'FIRE'
    : G.value?.status === 'normal'
      ? j('bms.status.normal')
      : j(`bms.status.${G.value?.status ?? 'unknown'}`),
)
const q = computed(() => E.filter((e) => B(e.id).current).length)
const tr = computed(() => E.filter((e) => B(e.id).status === 'offline').length)
const nr = computed(() => Math.round((q.value / E.length) * 100))
const rr = computed(() =>
  !z.value || H.value.length ? 'b-offline' : tr.value || U.value ? 'b-warn' : 'b-ok',
)
const ir = computed(() =>
  R.value
    ? De.map((e) => ({
        p: e,
        k: N(Me(R.value, e.id)),
        s: Me(R.value, e.id),
      }))
    : [],
)
const J = computed(() => B(k))
const ar = computed(() => L.meterSummary(k))
const Y = computed(() => ar.value?.today ?? null)
const snapshotTime = computed(() => Date.parse(R.value?.at))
const or = computed(() => (L.ready() ? (L.hourly(k, xe(snapshotTime.value)) ?? []) : []))
const sr = computed(() =>
  or.value.filter((e) => e.value != null && e.kind !== 'partial' && e.kind !== 'future'),
)
const X = computed(() =>
  sr.value.reduce((e, t_2) => (!e || (t_2.value ?? 0) > (e.value ?? 0) ? t_2 : e), null),
)
const cr = computed(() => (X.value ? `${O(X.value.t)}–${O(X.value.t + Ee)}` : ''))
const lr = computed(() => {
  const e = R.value?.energy.tou
  return !e || !Y.value ? null : (L.touCost(k, xe(snapshotTime.value), snapshotTime.value, e)?.baht ?? null)
})
const monthProjection = computed(() => {
  const now = snapshotTime.value
  if (!L.ready() || !Number.isFinite(now) || !R.value?.energy?.tou) return null
  const { y, m, d } = plantDate(now)
  const cost = completedMonthCost(L, k, monthStart(now), xe(now), R.value.energy.tou)
  return forecast(cost, y, m, d)?.projected ?? null
})
const peakText = computed(() => X.value
  ? `${t('overview.peak')} ${T(X.value.value, 0)} kWh · ${cr.value}`
  : t('overview.noFullHour'))
const costHint = computed(() => [
  monthProjection.value == null ? null : t('overview.projectionHint'),
  peakText.value,
  t('overview.peakHint'),
].filter(Boolean).join('\n'))
const ur = computed(() => ke(J.value, z.value))
const Z = computed(() => ur.value.kind === 'current')
const dr = (e) => Pe(B(e), z.value, j)
const fr = (e, t_3 = 1) => {
  const n = B(e)
  return n.value == null ? '—' : T(n.value, t_3)
}
const pr = computed(
  () =>
    `${Ve(J.value, z.value, t('overview.mainKw'), T(J.value.value, 0), 'kW', j)} · ${t(
      'overview.todayRange',
      {
        until: dr(k),
      },
    )}`,
)
const mr = [
  {
    id: 'SOL-01',
    val: () => fr('SOL-01', 0),
    unit: 'kW',
  },
  {
    id: 'CMP-01',
    val: () => T(R.value?.devices['CMP-01']?.values.kw, 0),
    unit: 'kW',
  },
  {
    id: 'CMP-02',
    val: () => T(R.value?.devices['CMP-02']?.values.kw, 0),
    unit: 'kW',
  },
  {
    id: 'CHL-01',
    val: () => T(R.value?.devices['CHL-01']?.values.returnT, 1),
    unit: '°C',
  },
  {
    id: 'PWS-01',
    val: () => String(R.value?.devices['PWS-01']?.values.tank ?? '—'),
    unit: '%',
  },
  {
    id: 'WWS-01',
    val: () => String(R.value?.devices['WWS-01']?.values.level ?? '—'),
    unit: '%',
  },
]
const hr = computed(() =>
  model.value
    ? mr.map((e) => {
        const t_4 = E.find((t_5) => t_5.id === e.id)
        const n = B(e.id)
        return {
          d: t_4,
          s: n,
          k: !n.current && n.quality === 'stale' ? 'stale' : N(n.status),
          nm: `${j(`bms.utilKind.${t_4.kind}`)}${/-0?2$/.test(e.id) ? ' 2' : /CMP-01/.test(e.id) ? ' 1' : ''}`,
          val: e.val(),
          unit: e.unit,
          title: Ve(n, z.value, t_4.name, e.val(), e.unit, j),
          lk: n.current ? '' : Ne(ke(n, z.value), j),
        }
      })
    : [],
)
const gr = {
  solar: 'solar',
  comp: 'wind',
  chiller: 'snow',
  purewater: 'droplet',
  wastewater: 'droplet',
}
const Q = computed(() =>
  [...(model.value?.currentAlarms() ?? [])].sort(
    (e, t_6) =>
      we[t_6.severity] - we[e.severity] ||
      Number(t_6.active) - Number(e.active) ||
      (w(t_6.startTs) ?? 0) - (w(e.startTs) ?? 0),
  ),
)
const _r = computed(() =>
  model.value
    ? Te.map((e) => {
        const t_7 = E.filter((t_8) => be(t_8) === e)
        const n = Je(t_7)
        const r = t_7.length || 1
        const i = (e, t_9, n, i) => ({
          val: e,
          k: t_9,
          f: n,
          label: i,
          show: e / r > 0.08,
        })
        return {
          sy: e,
          icon: defineIcon(Re[e]),
          n: t_7.length,
          segs: [
            i(n.ok + n.run + n.off, 'ok', 'ok', j('bms.status.normal')),
            i(n.warn, 'warn', 'warning', j('bms.status.warning')),
            i(n.alarm, 'alarm', 'alarm', 'Alarm'),
            i(n.unk, 'stale', 'unknown', j('bmsView.unknownLastKnown')),
            i(n.offline, 'offline', 'offline', 'Offline'),
          ].filter((e) => e.val),
        }
      })
    : [],
)
const vr = computed(() =>
  (model.value?.currentAlarms() ?? []).filter((e) => e.severity === 'critical' && e.active),
)
const yr = computed(() =>
  z.value
    ? vr.value.length
      ? 'crit'
      : V.value.unacked || V.value.alarm
        ? 'alarm'
        : V.value.warning || H.value.length
          ? 'warn'
          : 'ok'
    : 'off',
)
const br = computed(() => {
  switch (yr.value) {
    case 'off':
      return {
        icon: IconLinkOff,
        text: t('banner.gatewayDown'),
      }
    case 'crit':
      return {
        icon: IconFire,
        text: vr.value[0] ? ze(vr.value[0].message) : 'Critical',
      }
    case 'alarm':
      return {
        icon: IconBell,
        text: t('overview.alarmsWaiting', {
          n: V.value.unacked || V.value.alarm,
        }),
      }
    case 'warn':
      return {
        icon: IconWarn,
        text: t('overview.toCheck', {
          n: V.value.warning + H.value.length,
        }),
      }
    default:
      return {
        icon: IconCheckCircle,
        text: t('overview.allNormal'),
      }
  }
})
const xr = computed(() => E.filter((e) => B(e.id).current).length)
const Sr = computed(() => E.filter((e) => B(e.id).cause === 'reconnect').length)
const Cr = computed(() => {
  const e = E.length
  return z.value
    ? Sr.value
      ? {
          k: 'wait',
          txt: t('overview.dq.wait', {
            n: xr.value,
            total: e,
          }),
          title: t('overview.dq.waitTitle'),
        }
      : xr.value < e
        ? {
            k: 'part',
            txt: t('overview.dq.part', {
              n: xr.value,
              total: e,
            }),
            title: t('overview.dq.partTitle', {
              n: e - xr.value,
            }),
          }
        : {
            k: 'good',
            txt: t('overview.dq.good'),
            title: t('overview.dq.goodTitle'),
          }
    : {
        k: 'off',
        txt: t('overview.dq.off'),
        title: t('overview.dq.offTitle'),
      }
})
function wr() {
  I.gotoPath(
    yr.value === 'off' || (yr.value === 'warn' && H.value.length)
      ? '/monitoring/network'
      : '/monitoring/alarm-center',
  )
}
const $ = ref('both')
const Tr = computed(() => ($.value === 'both' ? D : D.filter((e) => e.id === $.value)))
const Er = computed(() =>
  ['fire', 'alarm', 'warn', 'offline', 'unknown'].map((e) => ({
    k: e,
    label: j(`bmsView.area.${e}`),
  })),
)
const Dr = computed(() => {
  const e = J.value.value || 0
  const t_10 = B('SOL-01').value || 0
  return e ? Math.round((t_10 / (e + t_10)) * 100) : 0
})
</script>

<template>
  <div v-if="R &amp;&amp; model" class="pg-fit ov-fit o2">
    <section class="ov-hero slim" :class="`h-${yr}`">
      <div class="ovh-l">
        <span class="ovh-q">
          <span class="ovh-live" :class="`q-${Cr.k}`" :title="Cr.title">
            <i class="live-dot"></i>{{ Cr.txt }}</span>
          <span class="ovh-clk" :title="t('overview.screenTimeHint')">
            <IconClock class="ic ic-sm" aria-hidden="true" />{{ t('overview.screen') }} <span class="mono">{{ ve(w(R.at)) }}</span>
          </span>
        </span>
        <h1>{{ t('overview.title') }}</h1>
        <p>
          {{ ye.name }}<span data-demo-only=""> · </span>
          <span class="ovh-mock">
            <IconFlask class="ic ic-sm" aria-hidden="true" />{{ t('topbar.simulated') }}</span>
        </p>
      </div>
      <button type="button" class="ovh-msg" @click="wr">
        <span class="ovh-mi">
          <component :is="br.icon" class="ic" aria-hidden="true" />
        </span>
        <span>{{ br.text }}</span>
        <IconChevronRight class="ic ic-sm" aria-hidden="true" />
      </button>
      <div class="ovh-act">
        <button type="button" class="btn ovh-btn primary" @click="P.openGroup([])">
          <IconGroup class="ic ic-sm" aria-hidden="true" />Group Control</button>
      </div>
    </section>
    <div class="o2-kpis">
      <button type="button" class="ovt" :class="Xe" @click="I.gotoPath('/monitoring/alarm-center')">
        <span class="ovt-g">
          <BmsRing :segs="Ye">
            <b v-if="V.active">{{ V.active }}</b>
            <IconCheck v-else class="ic" aria-hidden="true" />
          </BmsRing>
        </span>
        <span class="ovt-x">
          <span class="ovt-l">
            <IconBell class="ic ic-sm" aria-hidden="true" />Alarm</span>
          <span class="ovt-v">{{ V.active }}</span>
          <span class="ovt-s">
            <template v-if="V.unacked">
              <span class="pill-n">{{ V.unacked }}</span>
              <IconHourglass class="ic ic-sm" aria-hidden="true" />{{ t('overview.waitingAck') }}</template>
            <template v-else>
              <IconCheckCircle class="ic ic-sm" aria-hidden="true" />{{ t('overview.allAcked') }}</template>
          </span>
        </span>
      </button>
      <button type="button" class="ovt" :class="Qn" @click="P.openFp(Ze[0]?.id ?? 'FACP-01')">
        <span class="ovt-g">
          <span class="ovt-ic" :style="{ &quot;--c&quot;: M[Qe] }">
            <component :is="$n" class="ic" aria-hidden="true" />
          </span>
        </span>
        <span class="ovt-x">
          <span class="ovt-l">
            <IconFire class="ic ic-sm" aria-hidden="true" />Fire Alarm</span>
          <span class="ovt-v">{{ er }}</span>
          <span class="ovt-s">
            <span v-if="G?.unconfirmed" class="lk-cur">
              <IconLinkOff class="ic ic-sm" aria-hidden="true" />{{ t('overview.fireUnconfirmed') }}</span>
            <span v-else-if="G?.st &amp;&amp; !G.st.current" class="lk-cur">
              <IconLinkOff class="ic ic-sm" aria-hidden="true" />{{ t('overview.fireNoData') }}<template v-if="G.st.lastTs">
                · {{ t('overview.lastRead') }} <span class="mono">{{ O(G.st.lastTs) }}</span>
              </template>
            </span>
            <span v-else class="dots">
              <i
                v-for="t_14 in G?.zones ?? []"
                :key="t_14.id"
                class="dt"
                :style="{ &quot;--c&quot;: M[N(B(t_14.id).status)] ?? M.unknown }"
                :title="`Zone ${t_14.zone} — ${j(`bms.status.${B(t_14.id).status}`)}`"
              ></i>
            </span>
          </span>
        </span>
      </button>
      <button
        type="button"
        class="ovt"
        :class="rr"
        :title="t('overview.currentTitle')"
        @click="I.gotoPath('/monitoring/network')"
      >
        <span class="ovt-g">
          <BmsRing
            :segs="[{ v: q, color: M.ok, label: 'Online' }, { v: U, color: M.stale, label: 'Last known' }, { v: Math.max(0, E.length - q - U), color: M.offline, label: 'Offline' }]"
          >
            <b>{{ nr }}</b>
            <small>%</small>
          </BmsRing>
        </span>
        <span class="ovt-x">
          <span class="ovt-l">
            <IconNetwork class="ic ic-sm" aria-hidden="true" />{{ t('overview.currentData') }}</span>
          <span class="ovt-v">
            {{ q }}<small>/ {{ E.length }}</small>
          </span>
          <span class="ovt-s">
            <span class="dots">
              <i
                v-for="t_16 in ir"
                :key="t_16.p.id"
                class="dt"
                :style="{ &quot;--c&quot;: M[t_16.k] ?? M.unknown }"
                :title="`${t_16.p.short} — ${j(`bms.status.${t_16.s}`)}`"
              ></i>
            </span>
          </span>
        </span>
      </button>
      <button
        type="button"
        class="ovt o2-en"
        :class="Z ? 'b-ok' : 'b-unknown'"
        :title="pr"
        @click="I.gotoPath('/analytics/energy-summary')"
      >
        <span class="ovt-x">
          <span class="ovt-l">
            <IconEnergy class="ic ic-sm" aria-hidden="true" />{{ t('overview.energy') }}</span>
          <span class="ovt-v">
            <template v-if="ur.kind === 'nodata'">—</template>
            <span v-else :class="{ &quot;is-stale-t&quot;: !Z }">{{ fr(k, 0) }}</span>
            <small>{{ Z ? t('overview.kwNow') : 'kW' }}</small>
          </span>
          <span class="ovt-s">
            <template v-if="Z"></template>
            <BmsVqTag v-else :state="J" cls="ove-lk" :label="t('overview.mainKw')" :val="T(J, 0)" unit="kW" />
            <span>
              {{ t('overview.today') }} <b class="mono" :class="{ &quot;is-stale-t&quot;: !Z }">{{ Y ? T(Y.kwh, 0) : '—' }}</b> kWh<template v-if="Z"></template>
              <template v-else>{{ t('overview.until', { t: dr(k) }) }}</template>
            </span>
            <span
              v-if="Y &amp;&amp; (Y.hasEstimate || Y.hasMissing)"
              class="st st-warn sm"
              :title="t('fp.pm.hasEstimate')"
            >
              <IconWarn class="ic" aria-hidden="true" />
            </span>
          </span>
        </span>
        <span class="o2-spark">
          <BmsSparkBars v-if="or.length" :bars="or" :height="44" />
          <span v-else class="skel" style="height: 40px; display: block"></span>
        </span>
      </button>
      <button type="button" class="ovt" :class="W('SOL-01') ? 'b-ok' : 'b-unknown'" @click="P.openFp('SOL-01')">
        <span class="ovt-g">
          <BmsRing
            :size="52"
            :sw="7"
            :segs="[{ v: Dr, color: 'var(--plan-pv, #C9A227)', label: 'Solar' }, { v: 100 - Dr, color: 'var(--border)', label: 'Grid' }]"
          >
            <b>{{ Dr }}</b>
            <small>%</small>
          </BmsRing>
        </span>
        <span class="ovt-x">
          <span class="ovt-l">
            <IconSolar class="ic ic-sm" aria-hidden="true" />Solar</span>
          <span class="ovt-v">
            <span :class="{ &quot;is-stale-t&quot;: !W('SOL-01') &amp;&amp; B('SOL-01').value != null }">{{ fr('SOL-01') }}</span>
            <small>kW</small>
          </span>
          <span class="ovt-s">
            <BmsVqTag :state="B('SOL-01')" cls="ove-lk" label="Solar" :val="T(B('SOL-01').value, 1)" unit="kW" />
            <span>{{ R.devices['SOL-01']?.values.kwhToday == null ? '—' : T(R.devices['SOL-01']?.values.kwhToday, 0) }} {{ t('overview.kwhToday') }}</span>
          </span>
        </span>
      </button>
      <button
        type="button"
        class="ovt b-ok"
        :title="costHint"
        @click="I.gotoPath('/analytics/energy-summary')"
      >
        <span class="ovt-x">
          <span class="ovt-l">
            <IconMeter class="ic ic-sm" aria-hidden="true" />{{ t('overview.costToday') }} <span class="est-tag">{{ t('overview.estimate') }}</span>
          </span>
          <span class="ovt-v">
            <template v-if="lr == null">—</template>
            <template v-else>
              ≈<span :class="{ &quot;is-stale-t&quot;: !W(k) }">{{ T(lr, 0) }}</span>
            </template>
            <small>฿</small>
          </span>
          <span class="ovt-s">
            <IconTrend class="ic ic-sm" aria-hidden="true" />
            <template v-if="monthProjection != null">
              {{ t('overview.monthProjection') }}
              <b class="mono" :class="{ 'is-stale-t': !Z }">≈฿{{ T(monthProjection, 0) }}</b>
            </template>
            <template v-else>{{ peakText }}</template>
          </span>
        </span>
      </button>
    </div>
    <div class="o2-body fill-row">
      <section class="card o2-plan fill">
        <div class="card-h">
          <h2>
            <IconFloor class="ic ic-sm" aria-hidden="true" /> {{ t('overview.plan') }}</h2>
          <div class="seg sm" role="group" :aria-label="t('overview.planFloors')">
            <button type="button" :aria-pressed="$ === 'both'" @click="$ = 'both'">{{ D.map(e => e.name).join(' + ') }}</button>
            <button v-for="e in D" :key="e.id" type="button" :aria-pressed="$ === e.id" @click="$ = e.id">{{ e.name }}</button>
          </div>
          <div class="seg sm" role="group" :aria-label="t('overview.planView')">
            <button type="button" :title="t('overview.open2d')" @click="I.gotoPath('/monitoring/floor-plan')">
              <IconFloor class="ic ic-sm" aria-hidden="true" />2D</button>
            <button type="button" :title="t('overview.open3d')" @click="I.gotoPath('/monitoring/floor-plan-3d')">
              <IconCube class="ic ic-sm" aria-hidden="true" />3D</button>
          </div>
        </div>
        <div class="card-b o2-plan-b">
          <div class="minis o2-minis" :class="{ one: Tr.length === 1 }">
            <OverviewMiniMap v-for="e in Tr" :key="e.id" :floor="e" big />
          </div>
        </div>
        <div class="o2-plan-f small">
          <span class="row wrap legend-inline o2-lg">
            <span v-for="e in Er" :key="e.k" class="lg-sw">
              <i class="sw" :class="`a-${e.k}`"></i>{{ e.label }}</span>
          </span>
          <span class="o2-hint muted">
            <IconSearch class="ic ic-sm" aria-hidden="true" />{{ t('overview.planHint') }}</span>
        </div>
      </section>
      <section class="card o2-sys">
        <div class="card-h">
          <h2>
            <IconLayers class="ic ic-sm" aria-hidden="true" /> {{ t('overview.statusBySystem') }}</h2>
          <div class="right row wrap small o2-sys-lg">
            <span class="lg">
              <i :style="{ &quot;--c&quot;: M.ok }"></i>{{ j('bms.status.normal') }}</span>
            <span class="lg">
              <i :style="{ &quot;--c&quot;: M.warn }"></i>{{ j('bms.status.warning') }}</span>
            <span class="lg">
              <i :style="{ &quot;--c&quot;: M.alarm }"></i>Alarm</span>
            <span class="lg">
              <i :style="{ &quot;--c&quot;: M.stale }"></i>{{ t('overview.unknownShort') }}</span>
            <span class="lg">
              <i :style="{ &quot;--c&quot;: M.offline }"></i>Offline</span>
          </div>
        </div>
        <div class="card-b o2-sys-b">
          <div class="sbs">
            <div v-for="r in _r" :key="r.sy" class="sb-row">
              <button type="button" class="sb-l" :title="j(`bms.system.${r.sy}`)" @click="I.eqFilter({ type: r.sy })">
                <component :is="r.icon" class="ic ic-sm" aria-hidden="true" />
                <span class="ell">{{ j(`bms.system.${r.sy}`) }}</span>
              </button>
              <span class="sb">
                <button
                  v-for="i in r.segs"
                  :key="i.k"
                  type="button"
                  class="sb-s"
                  :style="{ &quot;--c&quot;: M[i.k], flex: i.val }"
                  :title="`${i.label}: ${i.val}`"
                  @click="I.eqFilter({ type: r.sy, status: i.f })"
                >
                  {{ i.show ? i.val : '' }}</button>
              </span>
              <span class="sb-n mono">{{ r.n }}</span>
            </div>
          </div>
          <div v-if="U" class="small lastknown" style="margin-top: 6px">
            <IconClock class="ic ic-sm" aria-hidden="true" /> {{ t('overview.notCurrentN', { n: U }) }}</div>
        </div>
      </section>
      <section class="card o2-utc">
        <div class="card-h">
          <h2>
            <IconGauge class="ic ic-sm" aria-hidden="true" /> Utilities</h2>
        </div>
        <div class="card-b">
          <div class="o2-uts" role="group" aria-label="Utilities">
            <button
              v-for="i in hr"
              :key="i.d.id"
              type="button"
              class="o2-ut"
              :class="{ &quot;is-run&quot;: i.k === 'run', &quot;is-alarm&quot;: i.k === 'alarm', &quot;is-lk&quot;: !i.s.current }"
              :title="i.title"
              @click="P.openFp(i.d.id)"
            >
              <span class="ut-ic" :style="{ &quot;--c&quot;: M[i.k] ?? M.unknown }">
                <component :is="defineIcon(gr[i.d.kind ?? ''])" class="ic" aria-hidden="true" />
              </span>
              <span class="o2-ut-x">
                <span class="ut-n">{{ i.nm }}</span>
                <span class="ut-v" :class="{ &quot;is-stale-t&quot;: !i.s.current }">
                  {{ i.val }}<small>{{ i.unit }}</small>
                </span>
              </span>
            </button>
          </div>
        </div>
      </section>
      <section class="card ov-alarms o2-al">
        <div class="card-h">
          <h2>
            <IconBell class="ic ic-sm" aria-hidden="true" /> {{ t('overview.alarmsToHandle') }}</h2>
          <span class="pill-n" :class="{ z: !V.unacked }">{{ Q.length }}</span>
          <button type="button" class="link-btn small right" @click="I.gotoPath('/monitoring/alarm-center')">
            {{ t('menu.alarm-center') }} <IconChevronRight class="ic ic-sm" aria-hidden="true" />
          </button>
        </div>
        <div class="card-b flush ova-b">
          <template v-if="Q.length">
            <ul class="ova">
              <li v-for="r in Q.slice(0, Zn)" :key="r.id">
                <button type="button" @click="I.alarmLocate(r.id)">
                  <i class="sev-bar" :style="{ &quot;--c&quot;: F[r.severity] }"></i>
                  <span class="mono b">{{ r.deviceId }}</span>
                  <span class="grow ell">{{ ze(r.message) }}</span>
                  <span v-if="model.alarmUnconfirmed(r)" class="unc-tag" :title="t('alarmCenter.unconfirmedHint')">{{ t('alarmCenter.unconfirmed') }}</span>
                  <template v-if="r.acked"></template>
                  <span v-else class="ack-dot" :title="t('alarmCenter.unacked')"></span>
                  <time class="small muted mono" :datetime="r.startTs" :title="Se(w(r.startTs))">{{ O(w(r.startTs)) }}</time>
                </button>
              </li>
            </ul>
            <button
              v-if="Q.length > Zn"
              type="button"
              class="tbl-foot link-btn"
              @click="I.gotoPath('/monitoring/alarm-center')"
            >
              {{ t('overview.viewAll', { n: Q.length - Zn }) }}</button>
          </template>
          <div v-else class="ova-ok">
            <IconCheckCircle class="ic" aria-hidden="true" />
            <span>{{ t('overview.noAlarm') }}</span>
          </div>
        </div>
        <div class="ova-hint small muted">{{ t('overview.alarmHint') }}</div>
      </section>
    </div>
  </div>
  <BmsSkeleton v-else layout="overview" />
</template>
