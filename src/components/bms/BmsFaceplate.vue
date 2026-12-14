<script>
var NO = {
    class: 'b',
  },
  ok = {
    key: 0,
    class: 'note alarm',
    style: {
      'margin-top': '8px',
    },
  }
</script>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import BmsFpAlarms from './BmsFpAlarms.vue'
import BmsFpTrend from './BmsFpTrend.vue'
import BmsStatusChip from './BmsStatusChip.vue'
import BmsValue from './BmsValue.vue'
import BmsVqChip from './BmsVqChip.vue'
import BmsVqTag from './BmsVqTag.vue'
import {
  IconAc,
  IconBell,
  IconCheck,
  IconCheckCircle,
  IconClock,
  IconEnergy,
  IconFire,
  IconHourglass,
  IconInfo,
  IconLayers,
  IconLinkOff,
  IconList,
  IconLock,
  IconLog,
  IconMeter,
  IconMinus,
  IconNetwork,
  IconPin,
  IconPlus,
  IconPower,
  IconSiren,
  IconTemp,
  IconTrend,
  IconUnknown,
  IconWarn,
  IconX,
  IconXCircle,
} from '../icons.js'
import { useBmsActions } from '../../composables/useBmsActions.js'
import { useI18n } from '../../composables/useI18n.js'
import {
  G as zt,
  J as un,
  K as Rt,
  T as sn,
  W as vn,
  _ as en,
  fe as Yt,
  he as fn,
  q as Bt,
  te as Ut,
  w as Ht,
} from '../../lib/bms.js'
import { ku, su, vu, xu } from '../../lib/bmsStatus.js'
import { jc, kc } from '../../lib/trendPoints.js'
import { bmsApi, useBmsPermissions, useBmsStore, useBmsText, useBmsUiStore } from '../../stores/bms.js'
import { useBmsDataStore } from '../../stores/bmsData.js'
const t = useBmsUiStore()
const n = useBmsStore()
const r = useBmsDataStore()
const { snapshot, model } = storeToRefs(n)
const { t: s } = useI18n()
const { bt, tk: l, tr, ago, duration, floorName, areaName } = useBmsText()
const h = useBmsActions()
const g = useBmsPermissions()
const _ = computed(() => (t.faceplate ? (Ht[t.faceplate] ?? null) : null))
const v = computed(() => (_.value && model.value ? model.value.state(_.value.id) : null))
const y = computed(() => (_.value ? snapshot.value?.devices[_.value.id] : void 0))
const x = computed(() => y.value?.values ?? {})
const C = computed(() => snapshot.value?.gateway.connected ?? true)
const w = computed(() => su(v.value, C.value))
const T = computed(() => w.value.kind === 'current')
const D = computed(() =>
  v.value?.quality === 'stale' ? 'is-stale' : v.value?.quality === 'offline' ? 'is-offline' : '',
)
const O = computed(() =>
  v.value?.status === 'alarm'
    ? 'color:var(--st-alarm)'
    : v.value?.status === 'warning'
      ? 'color:var(--st-warn)'
      : '',
)
const k = computed(() => (T.value ? s('fp.current') : s('fp.lastNotCurrent')))
const A = computed(() => kc(_.value ?? void 0).length > 0)
const j = computed(() => (_.value ? l(`fp.typeLabel.${_.value.type}`) : ''))
const ee = computed(() =>
  _.value
    ? `${s('fp.building')} › ${floorName(_.value.floorId)}${_.value.areaId ? ' › ' + areaName(_.value.areaId) : ''}`
    : '',
)
const te = computed(() =>
  _.value
    ? un(_.value.via)
        .map((e) => e.short)
        .join(' › ')
    : '',
)
const ne = computed(() => {
  const e = Rt(y.value?.lastUpdated)
  return {
    text: e ? `${zt(e)} · ${ago(e)}` : '—',
    title: `${Yt(e)} (${s('bms.timezone')})`,
    old: y.value?.quality !== 'good',
  }
})
const se = computed(() => {
  const e = _.value
  const t = y.value
  if (!e || !t || !snapshot.value) return null
  const n = Yt(Rt(t.lastUpdated))
  if (!C.value)
    return {
      icon: IconLinkOff,
      b: s('fp.qn.gwDown'),
      text: s('fp.qn.gwDownText', {
        read: n,
      }),
    }
  const r = model.value?.pathDownFor(e)
  return r
    ? {
        icon: IconLinkOff,
        b: s('fp.qn.pathDown', {
          name: sn[r]?.name ?? r,
        }),
        text: s('fp.qn.pathDownText', {
          read: n,
        }),
      }
    : t.quality === 'offline'
      ? {
          icon: IconLinkOff,
          b: s('fp.qn.offline'),
          text: s('fp.qn.offlineText', {
            time: zt(Rt(t.lastUpdated)),
            ago: ago(Rt(t.lastUpdated)),
          }),
        }
      : t.awaiting
        ? {
            icon: IconHourglass,
            b: s('fp.qn.awaiting'),
            text: s('fp.qn.awaitingText', {
              read: n,
            }),
          }
        : t.quality === 'stale'
          ? {
              icon: IconClock,
              b: s('fp.qn.stale'),
              text: s('fp.qn.staleText', {
                read: n,
                ago: ago(Rt(t.lastUpdated)),
              }),
            }
          : null
})
const ue = computed(() => (_.value ? (snapshot.value?.thresholds[_.value.id] ?? _.value.thresholds) : void 0))
const de = computed(() => /rh/i.test(v.value?.detail.key ?? ''))
const pe = computed(() => (_.value?.type === 'pm' ? r.meterSummary(_.value.id) : null))
const me = (e) =>
  e
    ? `${s('fp.pm.measured', {
        n: Math.round(e.completeness * 100),
      })}${e.hasEstimate ? ' · ' + s('fp.pm.hasEstimate') : ''}${e.hasMissing ? ' · ' + s('fp.pm.hasMissing') : ''}`
    : ''
const he = (e) => (e ? tr(`energyText.${e.key}`, e.params) : '')
const ge = computed(() => (_.value?.type === 'fire_panel' ? en.filter((e) => e.panel === _.value.id) : []))
const _e = (e) => snapshot.value?.alarms.find((t) => t.deviceId === e && t.active)
const ve = (e) => e.name.split('–')[1]?.trim() || e.name
const ye = computed(() =>
  _.value?.type === 'alarm' ? en.filter((e) => e.type === 'alarm' && e.tb === _.value.tb) : [],
)
const be = (e, t = 1) => Bt(e, t)
const xe = computed(() => {
  const e = _.value
  const t = x.value
  if (!e) return []
  if (e.type === 'util')
    return (
      {
        solar: [
          [s('fp.util.output'), be(t.kw), 'kW'],
          [s('fp.util.energyToday'), be(t.kwhToday, 0), 'kWh'],
          ['Performance ratio', t.pr == null ? '—' : be(t.pr, 2), ''],
          [s('fp.util.installed'), be(e.sim?.kwp, 0), 'kWp'],
        ],
        comp: [
          [s('fp.util.pressure'), be(t.pressure, 2), 'bar'],
          [s('fp.util.power'), be(t.kw), 'kW'],
          ['Outlet temp', be(t.outletT), '°C'],
          [s('fp.util.hours'), be(t.hours, 0), 'h'],
        ],
        chiller: [
          ['Supply temp', be(t.supplyT), '°C'],
          ['Return temp', be(t.returnT), '°C'],
          ['ΔT', t.returnT == null || t.supplyT == null ? '—' : be(t.returnT - t.supplyT), 'K'],
          [s('fp.util.power'), be(t.kw), 'kW'],
        ],
        purewater: [
          ['Conductivity', be(t.cond, 2), 'µS/cm'],
          ['Flow', be(t.flow), 'm³/h'],
          [s('fp.util.tank'), be(t.tank, 0), '%'],
        ],
        wastewater: [
          ['pH', be(t.ph), ''],
          ['Flow', be(t.flow), 'm³/h'],
          [s('fp.util.pond'), be(t.level, 0), '%'],
        ],
      }[e.kind ?? ''] ?? []
    )
  if (e.type === 'mach') {
    const n = t.state ? l(`bms.machState.${t.state}`, t.state) : '—'
    return (
      {
        fm: [
          [s('fp.mach.state'), n, ''],
          [s('fp.mach.countToday'), be(t.count, 0), 'pcs'],
          [s('fp.mach.rate'), be(t.rate, 0), 'pcs/min'],
        ],
        line: [
          [s('fp.mach.state'), n, ''],
          [s('fp.mach.countToday'), be(t.count, 0), 'pcs'],
          [s('fp.mach.oee'), t.oee == null ? '—' : be(t.oee, 0), '%'],
        ],
        pal: [
          [s('fp.mach.state'), n, ''],
          [s('fp.mach.palletsToday'), be(t.count, 0), 'pallet'],
        ],
        tank: [
          [s('fp.mach.state'), n, ''],
          [s('fp.mach.level'), be(t.levelPct, 0), '%'],
          [s('fp.mach.weight'), be(t.weightKg, 0), 'kg'],
          ['Agitator', t.agitator ? 'ON' : 'OFF', ''],
        ],
        scr: [
          [s('fp.mach.state'), n, ''],
          ['Differential pressure', be(t.dp, 0), 'Pa'],
          ['Fan', t.fanOn || t.fan ? 'ON' : 'OFF', ''],
        ],
      }[e.kind ?? ''] ?? []
    )
  }
  return []
})
const we = computed(() => (_.value?.type === 'mach' ? en.filter((e) => e.parentId === _.value.id) : []))
const Te = computed(() => kc(_.value ?? void 0).slice(0, _.value?.type === 'mach' ? 1 : 2))
const Ee = computed(() => (_.value?.profile ? Ut[_.value.profile] : void 0))
const Oe = computed(() => (_.value?.type === 'ac' ? h.controlBlock(_.value.id) : null))
const Ae = computed(() => (_.value ? t.draftFor(snapshot.value, _.value.id) : null))
const Ne = computed(() => (_.value ? t.changesOf(snapshot.value, _.value.id) : {}))
const Re = computed(() => Object.keys(Ne.value).length)
const ze = computed(() => !!_.value && t.review === _.value.id && Re.value > 0)
const Be = computed(() => (_.value ? snapshot.value?.commands[_.value.id] : void 0))
const Ue = computed(() => !!Be.value && (Be.value.status === 'sending' || Be.value.status === 'pending'))
const Ge = computed(
  () => !!Ee.value && !!Ae.value?.mode && Ee.value.setpoint.activeModes.includes(Ae.value.mode),
)
const Ke = (e, t) =>
  xu(
    {
      [e]: t,
    },
    tr,
    true,
  )
const Je = computed(() => {
  const e = x.value
  return e.source
    ? e.overrideUntil
      ? s('fp.ac.sourceLeft', {
          src: e.source,
          left: duration(Date.parse(e.overrideUntil) - Date.now()),
        })
      : e.source
    : '—'
})
const Ye = computed(() =>
  Be.value
    ? {
        sending: 4,
        pending: 5,
        confirmed: 6,
        failed: 6,
        timeout: 6,
      }[Be.value.status]
    : -1,
)
const Xe = ['select', 'adjust', 'review', 'confirm', 'pending', 'readback', 'result']
const Ze = computed(() => (Be.value ? xu(Be.value.changes, tr) : ''))
const Qe = computed(() => {
  const e = Be.value
  if (!e)
    return {
      el: 0,
      total: 0,
    }
  const t = Date.parse(e.startedAt)
  const n = (e.timeoutAt ? Date.parse(e.timeoutAt) : t + 12000) - t
  return {
    el: Math.round((Date.now() - t) / 1000),
    total: Math.round(n / 1000),
  }
})
function $e(e, n) {
  if (_.value)
    t.setDraft(_.value.id, {
      [e]: n,
    })
}
function tt(e) {
  if (!_.value || !Ee.value || !Ae.value) return
  const n = Ee.value.setpoint
  const r = Ae.value.setpoint ?? n.min
  t.setDraft(_.value.id, {
    setpoint: fn(Math.round((r + e * n.step) * 10) / 10, n.min, n.max),
  })
}
const at = computed(() => Ee.value?.mode.options ?? [])
const ot = computed(() => Ee.value?.fan.options ?? [])
const st = computed(() => [
  {
    v: 0,
    label: s('fp.ac.noOverride'),
  },
  ...(Ee.value?.override.durations ?? []).map((e) => ({
    v: e,
    label: duration(e * 60000),
  })),
])
const ct = ref([])
watch(
  () => [_.value?.id, Be.value?.status, Be.value?.id],
  async () => {
    if (_.value?.type === 'ac')
      try {
        ct.value = (await bmsApi.activity()).filter((e) => e.deviceId === _.value?.id && e.cmdId).slice(0, 4)
      } catch {
        ct.value = []
      }
  },
  {
    immediate: true,
  },
)
const ut = computed(() => !Oe.value && Re.value > 0)
const dt = computed(() => {
  if (!_.value || !x.value.filter || !g.canSettings()) return false
  const e = h.controlBlockText(_.value.id)
  return !e || e.key === 'bms.reason.noPermission'
})
async function pt() {
  if (_.value) await h.sendDraft(_.value.id)
}
function mt() {
  t.closeFp()
}
const gt = useRouter()
function _t() {
  t.closeFp()
  gt.push('/system/activity-log')
}
</script>

<template>
  <aside
    v-if="_ &amp;&amp; v"
    :key="t.fpSeq"
    class="drawer fp-enter"
    :class="{ &quot;has-foot&quot;: _.type === 'ac' }"
    role="dialog"
    aria-modal="false"
    aria-labelledby="fp-title"
  >
    <div class="drawer-h">
      <div class="dicon">
        <component :is="ku(_)" class="ic ic-lg" aria-hidden="true" />
      </div>
      <div class="grow">
        <div class="row" style="gap: 6px">
          <span class="mono" style="font-weight: 600">{{ _.id }}</span>
          <span class="tag">{{ j }}</span>
        </div>
        <h2 id="fp-title">{{ _.name }}</h2>
        <div class="loc">{{ ee }}</div>
        <div class="loc">
          <IconNetwork class="ic ic-sm" aria-hidden="true" /> {{ te }}<template v-if="_.model"> · {{ _.model }}</template>
        </div>
        <div class="row wrap" style="margin-top: 6px">
          <BmsStatusChip :status="v.status" :label="v.status === 'running' ? s('fp.runningOn') : undefined" />
          <BmsVqChip :state="v" />
          <span class="small muted">
            {{ s('fp.updated') }} <span :class="[ne.old ? 'lastknown' : 'muted small', 'nowrap']" :title="ne.title">{{ ne.text }}</span>
          </span>
        </div>
        <div class="row" style="margin-top: 8px">
          <button type="button" class="btn btn-sm" @click="h.locate(_.id)">
            <IconPin class="ic ic-sm" aria-hidden="true" />{{ s('fp.onPlan') }}</button>
          <button v-if="A" type="button" class="btn btn-sm" @click="h.trendOf(_.id)">
            <IconTrend class="ic ic-sm" aria-hidden="true" />Trend</button>
        </div>
      </div>
      <button type="button" class="icon-btn" :aria-label="s('fp.close')" @click="mt">
        <IconX class="ic" aria-hidden="true" />
      </button>
    </div>
    <div class="drawer-b">
      <div v-if="se" class="note warn">
        <component :is="se.icon" class="ic" aria-hidden="true" />
        <div>
          <b>{{ se.b }}</b> — {{ se.text }}</div>
      </div>
      <template v-if="_.type === 'temp' &amp;&amp; ue">
        <section class="fp-sec">
          <h3>
            <IconTemp class="ic ic-sm" aria-hidden="true" />{{ k }}</h3>
          <div class="b">
            <div class="row wrap" style="gap: 18px">
              <div class="bigval" :class="D" :style="D ? '' : O">
                {{ v.valueText }}<span class="u">°C</span>
              </div>
              <div class="bigval" :class="D" :style="D ? '' : de ? O : ''">
                {{ v.rhText }}<span class="u">%RH</span>
              </div>
              <div class="stack" style="gap: 4px">
                <BmsStatusChip :status="v.status" :label="v.detail.key ? bt(v.detail) : undefined" />
                <span v-if="v.quality === 'good'" class="small muted">{{ s('fp.lastRead', { time: Yt(Rt(v.lastUpdated)) }) }}</span>
                <template v-else>
                  <BmsVqTag :state="v" />
                  <span class="small muted">{{ s('fp.readAt', { time: Yt(Rt(v.lastUpdated)) }) }}</span>
                </template>
              </div>
            </div>
          </div>
        </section>
        <section class="fp-sec">
          <h3>
            <IconWarn class="ic ic-sm" aria-hidden="true" />{{ s('fp.thresholds') }}</h3>
          <div class="b">
            <div class="mgrid">
              <div class="mcell">
                <div class="l">Low Alarm ≤</div>
                <div class="v">
                  {{ Bt(ue.alarmLo, 1) }}<span class="u">°C</span>
                </div>
              </div>
              <div class="mcell">
                <div class="l">Low Warning ≤</div>
                <div class="v">
                  {{ Bt(ue.warnLo, 1) }}<span class="u">°C</span>
                </div>
              </div>
              <div class="mcell">
                <div class="l">High Warning ≥</div>
                <div class="v">
                  {{ Bt(ue.warnHi, 1) }}<span class="u">°C</span>
                </div>
              </div>
              <div class="mcell">
                <div class="l">High Alarm ≥</div>
                <div class="v">
                  {{ Bt(ue.alarmHi, 1) }}<span class="u">°C</span>
                </div>
              </div>
              <div class="mcell">
                <div class="l">RH Warning ≥</div>
                <div class="v">
                  {{ Bt(ue.rhWarnHi, 0) }}<span class="u">%</span>
                </div>
              </div>
              <div class="mcell">
                <div class="l">RH Alarm ≥</div>
                <div class="v">
                  {{ Bt(ue.rhAlarmHi, 0) }}<span class="u">%</span>
                </div>
              </div>
            </div>
            <dl class="kv" style="margin-top: 8px">
              <dt>{{ s('fp.temp.loop') }}</dt>
              <dd>{{ _.loop || '—' }} → Converter Panel</dd>
              <dt>{{ s('fp.temp.kind') }}</dt>
              <dd>{{ _.ex ? s('fp.temp.ex') : 'Standard' }}</dd>
            </dl>
            <div class="small muted" style="margin-top: 6px">{{ g.canSettings() ? s('fp.temp.editHint') : s('fp.temp.editHintAdmin') }}</div>
          </div>
        </section>
        <section class="fp-sec">
          <h3>
            <IconTrend class="ic ic-sm" aria-hidden="true" />{{ s('fp.trend24') }}</h3>
          <div class="b">
            <BmsFpTrend
              :dev-id="_.id"
              :series="[{ point: 'temp', name: s('trends.pt.temp.temp'), unit: '°C', color: 'var(--ch-1)' }, { point: 'rh', name: s('trends.pt.temp.rh'), unit: '%RH', color: 'var(--ch-2)', digits: 0 }]"
              :thresholds="[{ v: ue.warnHi, kind: 'w', unit: '°C', label: 'High' }, { v: ue.alarmHi, kind: 'a', unit: '°C', label: 'High Alarm' }]"
            />
          </div>
        </section>
        <section class="fp-sec">
          <h3>
            <IconBell class="ic ic-sm" aria-hidden="true" />{{ s('fp.relatedAlarms') }}</h3>
          <div class="b">
            <BmsFpAlarms :dev-ids="[_.id]" />
          </div>
        </section>
        <div class="note lock">
          <IconLock class="ic" aria-hidden="true" />
          <div>{{ s('fp.mon.temp') }}</div>
        </div>
      </template>
      <template v-else-if="_.type === 'pm' &amp;&amp; _.meter">
        <section class="fp-sec">
          <h3>
            <IconMeter class="ic ic-sm" aria-hidden="true" />{{ k }}</h3>
          <div class="b">
            <div class="row wrap">
              <div class="bigval" :class="D">
                {{ v.valueText }}<span class="u">kW</span>
              </div>
              <span class="small muted">{{ s('fp.pm.activePower') }}</span>
              <BmsVqTag :state="v" />
            </div>
            <div class="mgrid" style="margin-top: 8px">
              <div class="mcell" title="Cumulative energy register">
                <div class="l">{{ s('fp.pm.reading') }}</div>
                <div class="v">
                  {{ Bt(x.kwhReading, 1) }}<span class="u">kWh</span>
                </div>
              </div>
              <div class="mcell">
                <div class="l">{{ s('fp.pm.serial') }}</div>
                <div class="v">
                  <span style="font-size: 13px">{{ x.serial || '—' }}</span>
                </div>
              </div>
              <div class="mcell">
                <div class="l">Power factor</div>
                <div class="v">{{ Bt(x.pf, 2) }}</div>
              </div>
              <div class="mcell">
                <div class="l">Frequency</div>
                <div class="v">
                  {{ Bt(x.hz, 2) }}<span class="u">Hz</span>
                </div>
              </div>
              <div v-if="_.meter.phases === 3" class="mcell">
                <div class="l">Voltage L-L</div>
                <div class="v">
                  {{ Bt(x.vLL, 1) }}<span class="u">V</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section class="fp-sec">
          <h3>
            <IconLayers class="ic ic-sm" aria-hidden="true" />{{ s('fp.pm.phases') }}</h3>
          <div class="b">
            <table v-if="_.meter.phases === 3" class="phase-tbl">
              <thead>
                <tr>
                  <th></th>
                  <th>L1</th>
                  <th>L2</th>
                  <th>L3</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Voltage L-N (V)</td>
                  <td v-for="(e, t) in x.vLN ?? []" :key="t">{{ Bt(e, 1) }}</td>
                </tr>
                <tr>
                  <td>Current (A)</td>
                  <td v-for="(e, t) in x.amp ?? []" :key="t">{{ Bt(e, 1) }}</td>
                </tr>
              </tbody>
            </table>
            <div v-else class="small muted">{{ s('fp.pm.singlePhase', { v: Bt((x.vLN ?? [])[0], 1), a: Bt((x.amp ?? [])[0], 1) }) }}</div>
          </div>
        </section>
        <section class="fp-sec">
          <h3>
            <IconEnergy class="ic ic-sm" aria-hidden="true" />{{ s('fp.pm.energy') }}</h3>
          <div class="b">
            <div class="mgrid">
              <div class="mcell">
                <div class="l">{{ s('fp.pm.today') }}</div>
                <div class="v">
                  <template v-if="pe?.today">{{ Bt(pe.today.kwh, 1) }}</template>
                  <span v-else class="muted">{{ s('fp.loading') }}</span>
                  <span class="u">kWh</span>
                </div>
                <div class="small muted">{{ me(pe?.today) }}</div>
              </div>
              <div class="mcell">
                <div class="l">{{ s('fp.pm.month') }}</div>
                <div class="v">
                  <template v-if="pe?.month">{{ Bt(pe.month.kwh, 1) }}</template>
                  <span v-else class="muted">{{ s('fp.loading') }}</span>
                  <span class="u">kWh</span>
                </div>
                <div class="small muted">{{ me(pe?.month) }}</div>
              </div>
            </div>
            <div v-if="pe?.resets.length" class="note warn" style="margin-top: 8px">
              <IconInfo class="ic" aria-hidden="true" />
              <div>
                <template v-for="(e, t) in pe.resets">
                  <br v-if="t">{{ Yt(e.start) }} — {{ he(e.note) }} ({{ s('fp.pm.estimatedPeriod') }})</template>
              </div>
            </div>
            <div class="small" style="margin-top: 8px">
              <template v-if="_.meter.parent">
                {{ s('fp.pm.subOf') }} <button type="button" class="link-btn" @click="t.openFp(_.meter.parent)">{{ _.meter.parent }}</button> — <b>{{ s('fp.pm.noDouble') }}</b>
              </template>
              <template v-else>
                <b>{{ s('fp.pm.main') }}</b> — {{ s('fp.pm.mainText') }}</template>
            </div>
            <div style="margin-top: 6px">
              <button type="button" class="btn btn-sm" @click="h.energyOf(_.id)">
                <IconEnergy class="ic ic-sm" aria-hidden="true" />{{ s('fp.pm.viewConsumption') }}</button>
            </div>
          </div>
        </section>
        <section class="fp-sec">
          <h3>
            <IconTrend class="ic ic-sm" aria-hidden="true" />{{ s('fp.trend24') }}</h3>
          <div class="b">
            <BmsFpTrend
              :dev-id="_.id"
              :series="[{ point: 'kw', name: 'Active power', unit: 'kW', color: 'var(--ch-1)' }]"
            />
          </div>
        </section>
        <section class="fp-sec">
          <h3>
            <IconBell class="ic ic-sm" aria-hidden="true" />{{ s('fp.relatedAlarms') }}</h3>
          <div class="b">
            <BmsFpAlarms :dev-ids="[_.id]" />
          </div>
        </section>
        <div class="note lock">
          <IconLock class="ic" aria-hidden="true" />
          <div>{{ s('fp.mon.pm') }}</div>
        </div>
      </template>
      <template v-else-if="_.type === 'fire_panel'">
        <section class="fp-sec">
          <h3>
            <IconFire class="ic ic-sm" aria-hidden="true" />{{ s('fp.fire.panelStatus') }}</h3>
          <div class="b">
            <dl class="kv">
              <dt>{{ s('fp.fire.overall') }}</dt>
              <dd>
                <BmsStatusChip :status="v.status" />
                <span class="small">{{ bt(v.detail) }}</span>
              </dd>
              <dt>Communication</dt>
              <dd>
                <BmsStatusChip v-if="y?.quality === 'good'" status="normal" label="Online" />
                <BmsStatusChip v-else status="unknown" :label="s('fp.fire.commUnknown')" />
              </dd>
              <dt>{{ s('fp.fire.dataLevel') }}</dt>
              <dd>
                {{ s('fp.fire.dataLevelText') }} <span class="tag mock">{{ s('fp.assumption') }}</span>
              </dd>
            </dl>
            <template v-if="y?.quality === 'good'"></template>
            <div v-else class="note alarm" style="margin-top: 8px">
              <IconUnknown class="ic" aria-hidden="true" />
              <div>{{ s('fp.fire.noData') }}</div>
            </div>
          </div>
        </section>
        <section class="fp-sec">
          <h3>
            <IconLayers class="ic ic-sm" aria-hidden="true" />Zones ({{ ge.length }})</h3>
          <div class="b">
            <table class="tbl" style="margin: -10px -12px; width: calc(100% + 24px)">
              <thead>
                <tr>
                  <th>
                    <span class="th">Zone</span>
                  </th>
                  <th>
                    <span class="th">{{ s('fp.fire.area') }}</span>
                  </th>
                  <th>
                    <span class="th">{{ s('fp.fire.status') }}</span>
                  </th>
                  <th>
                    <span class="th">{{ s('fp.fire.started') }}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="e in ge"
                  :key="e.id"
                  tabindex="0"
                  style="cursor: pointer"
                  @click="t.openFp(e.id)"
                  @keydown.enter="t.openFp(e.id)"
                >
                  <td class="tagcell">Z{{ e.zone }}</td>
                  <td>
                    {{ ve(e) }}<div class="small muted">{{ (e.areaIds ?? []).map(areaName).join(', ') }}</div>
                  </td>
                  <td>
                    <BmsStatusChip
                      :status="model.state(e.id).status"
                      :label="model.state(e.id).status === 'normal' ? undefined : model.state(e.id).valueText"
                    />
                  </td>
                  <td class="small nowrap">{{ _e(e.id) ? zt(Rt(_e(e.id).startTs)) : '—' }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section class="fp-sec">
          <h3>{{ s('fp.fire.events') }}</h3>
          <div class="b">
            <BmsFpAlarms :dev-ids="[_.id, ...ge.map(e => e.id)]" />
          </div>
        </section>
        <div class="note lock">
          <IconLock class="ic" aria-hidden="true" />
          <div>{{ s('fp.mon.fire') }}</div>
        </div>
      </template>
      <template v-else-if="_.type === 'fire_zone'">
        <section class="fp-sec">
          <h3>
            <IconFire class="ic ic-sm" aria-hidden="true" />{{ s('fp.fire.zoneStatus') }}</h3>
          <div class="b">
            <div class="row wrap">
              <div class="bigval" :style="v.status === 'fire' ? 'color:var(--st-alarm)' : ''">{{ v.valueText }}</div>
              <BmsStatusChip :status="v.status" />
            </div>
            <dl class="kv" style="margin-top: 8px">
              <dt>{{ s('fp.fire.panel') }}</dt>
              <dd>
                <button type="button" class="link-btn" @click="t.openFp(_.panel)">{{ _.panel }}</button>
              </dd>
              <dt>{{ s('fp.fire.coverage') }}</dt>
              <dd>{{ (_.areaIds ?? []).map(areaName).join(', ') }} ({{ floorName(_.floorId) }})</dd>
              <dt>{{ s('fp.fire.started') }}</dt>
              <dd>{{ _e(_.id) ? Yt(Rt(_e(_.id).startTs)) : '—' }}</dd>
              <dt>{{ s('fp.fire.posLevel') }}</dt>
              <dd>{{ s('fp.fire.posLevelText') }}</dd>
            </dl>
            <div v-if="v.status === 'unknown'" class="note alarm" style="margin-top: 8px">
              <IconUnknown class="ic" aria-hidden="true" />
              <div>{{ s('fp.fire.zoneUnknown') }}</div>
            </div>
          </div>
        </section>
        <section class="fp-sec">
          <h3>{{ s('fp.fire.events') }}</h3>
          <div class="b">
            <BmsFpAlarms :dev-ids="[_.id]" />
          </div>
        </section>
        <div class="note lock">
          <IconLock class="ic" aria-hidden="true" />
          <div>{{ s('fp.mon.fire') }}</div>
        </div>
      </template>
      <template v-else-if="_.type === 'alarm'">
        <section class="fp-sec">
          <h3>
            <IconSiren class="ic ic-sm" aria-hidden="true" />{{ s('fp.alarm.title') }}</h3>
          <div class="b">
            <div class="row wrap">
              <div class="bigval" :style="v.status === 'alarm' ? 'color:var(--st-alarm)' : ''">{{ v.valueText }}</div>
              <BmsStatusChip :status="v.status" />
            </div>
            <dl class="kv" style="margin-top: 8px">
              <dt>{{ s('fp.alarm.tag') }}</dt>
              <dd class="mono">{{ _.tag }}</dd>
              <dt>{{ s('fp.alarm.meaning') }}</dt>
              <dd>{{ _.desc }}</dd>
              <dt>Terminal</dt>
              <dd>{{ _.tb }} · Alarm Monitoring Panel → TB-2F PUC Module (BACnet/IP)</dd>
              <dt>{{ s('fp.alarm.signal') }}</dt>
              <dd>Dry contact (NO/NC — TBC)</dd>
            </dl>
            <div v-if="v.status === 'unknown'" class="note alarm" style="margin-top: 8px">
              <IconUnknown class="ic" aria-hidden="true" />
              <div>{{ s('fp.alarm.unknown') }}</div>
            </div>
          </div>
        </section>
        <section class="fp-sec">
          <h3>
            <IconList class="ic ic-sm" aria-hidden="true" />{{ s('fp.alarm.others', { tb: _.tb ?? '' }) }}</h3>
          <div class="b">
            <ul class="mini-list" style="margin: -10px -12px">
              <li v-for="e in ye" :key="e.id">
                <button type="button" @click="t.openFp(e.id)">
                  <span class="mono small">{{ e.tag }}</span>
                  <span class="grow">
                    <div class="t1">{{ e.desc }}</div>
                  </span>
                  <BmsStatusChip :status="model.state(e.id).status" />
                </button>
              </li>
            </ul>
          </div>
        </section>
        <section class="fp-sec">
          <h3>
            <IconBell class="ic ic-sm" aria-hidden="true" />{{ s('fp.relatedAlarms') }}</h3>
          <div class="b">
            <BmsFpAlarms :dev-ids="[_.id]" />
          </div>
        </section>
        <div class="note lock">
          <IconLock class="ic" aria-hidden="true" />
          <div>{{ s('fp.mon.alarm') }}</div>
        </div>
      </template>
      <template v-else-if="_.type === 'util' || _.type === 'mach'">
        <section class="fp-sec">
          <h3>
            <component :is="ku(_)" class="ic ic-sm" aria-hidden="true" />{{ k }}</h3>
          <div class="b">
            <div class="row wrap">
              <div v-if="_.kind === 'tank'" class="tank-g" aria-hidden="true">
                <span :style="{ height: `${fn(x.levelPct ?? 0, 0, 100)}%` }"></span>
              </div>
              <div class="bigval" :class="D">
                {{ v.valueText }}<span class="u">{{ v.unit }}</span>
              </div>
              <BmsStatusChip :status="v.status" :label="v.detail.key ? bt(v.detail) : undefined" />
            </div>
            <div class="mgrid" style="margin-top: 8px">
              <div v-for="e in xe" :key="e[0]" class="mcell">
                <div class="l">{{ e[0] }}</div>
                <div class="v">
                  {{ e[1] }}<span v-if="e[2]" class="u">{{ e[2] }}</span>
                </div>
              </div>
            </div>
            <div v-if="_.type === 'util' &amp;&amp; _.meterId" class="small" style="margin-top: 8px">
              {{ s('fp.util.meter') }} <button type="button" class="link-btn" @click="t.openFp(_.meterId)">{{ _.meterId }}</button>
            </div>
            <div v-if="_.parentId" class="small" style="margin-top: 8px">
              {{ s('fp.mach.inLine') }} <button type="button" class="link-btn" @click="t.openFp(_.parentId)">{{ _.parentId }}</button>
            </div>
          </div>
        </section>
        <section v-if="we.length" class="fp-sec">
          <h3>
            <IconList class="ic ic-sm" aria-hidden="true" />{{ s('fp.mach.kids', { n: we.length }) }}</h3>
          <div class="b">
            <ul class="mini-list" style="margin: -10px -12px">
              <li v-for="e in we" :key="e.id">
                <button type="button" @click="t.openFp(e.id)">
                  <span class="mono small">{{ e.id }}</span>
                  <span class="grow">
                    <BmsValue :state="model.state(e.id)" />
                  </span>
                  <BmsStatusChip :status="model.state(e.id).status" />
                </button>
              </li>
            </ul>
          </div>
        </section>
        <section v-if="Te.length" class="fp-sec">
          <h3>
            <IconTrend class="ic ic-sm" aria-hidden="true" />{{ s('fp.trend24') }}</h3>
          <div class="b">
            <BmsFpTrend
              :dev-id="_.id"
              :series="Te.map((e, t) => ({ point: e.p, name: l(jc(_.id, e.p)), unit: e.unit, color: t ? 'var(--ch-2)' : 'var(--ch-1)', digits: e.digits }))"
            />
          </div>
        </section>
        <section class="fp-sec">
          <h3>
            <IconBell class="ic ic-sm" aria-hidden="true" />{{ s('fp.relatedAlarms') }}</h3>
          <div class="b">
            <BmsFpAlarms :dev-ids="[_.id]" />
          </div>
        </section>
        <div class="note lock">
          <IconLock class="ic" aria-hidden="true" />
          <div>{{ _.type === 'util' ? s('fp.mon.util') : s('fp.mon.mach') }}</div>
        </div>
      </template>
      <template v-else-if="_.type === 'ac' &amp;&amp; Ee &amp;&amp; Ae">
        <section class="fp-sec">
          <h3>
            <IconAc class="ic ic-sm" aria-hidden="true" />{{ v.current ? s('fp.ac.fbCurrent') : s('fp.ac.fbLast', { time: vn(Rt(y?.lastUpdated)) }) }}</h3>
          <div class="b">
            <div class="row wrap" style="gap: 16px">
              <div>
                <div class="small muted">On / Off</div>
                <div class="bigval" :class="D" style="font-size: 24px">{{ x.power == null ? '—' : x.power ? 'ON' : 'OFF' }}</div>
              </div>
              <div>
                <div class="small muted">Room temp</div>
                <div class="bigval" :class="D" style="font-size: 24px">
                  {{ Ee.roomTemp.read && x.roomTemp != null ? Bt(x.roomTemp, 1) : '—' }}<span class="u">°C</span>
                </div>
                <template v-if="Ee.roomTemp.read"></template>
                <div v-else class="small muted">{{ s('fp.ac.notSupported') }}</div>
              </div>
              <div>
                <div class="small muted">Setpoint feedback</div>
                <div class="bigval" :class="D" style="font-size: 24px">
                  {{ Bt(x.setpoint, 1) }}<span class="u">°C</span>
                </div>
              </div>
            </div>
            <dl class="kv" style="margin-top: 10px">
              <dt>Mode</dt>
              <dd>{{ x.mode ? l(`bms.acMode.${x.mode}`, x.mode) : '—' }}</dd>
              <dt>Fan speed</dt>
              <dd>{{ x.fan ? l(`fp.fan.${x.fan}`, x.fan) : '—' }}</dd>
              <dt>Filter sign</dt>
              <dd>{{ x.filter ? 'Yes' : 'No' }}</dd>
              <dt>Fault / Error code</dt>
              <dd>
                <template v-if="x.fault">
                  <span class="st st-alarm">
                    <IconXCircle class="ic" aria-hidden="true" />Fault {{ x.fault }}</span>
                  <span class="small">{{ Ee.errorCodes[x.fault] ?? '' }}</span>
                </template>
                <BmsStatusChip v-else status="normal" :label="s('fp.ac.noFault')" />
              </dd>
              <dt>Communication</dt>
              <dd>
                <BmsStatusChip v-if="T" status="normal" label="Online" />
                <BmsStatusChip v-else-if="y?.quality === 'offline'" status="offline" />
                <BmsVqChip v-else :state="v" />
              </dd>
              <dt>{{ s('fp.ac.source') }}</dt>
              <dd>
                <template v-if="Ee.source.read">{{ Je }}</template>
                <span v-else class="muted">{{ s('fp.ac.noSourceData') }}</span>
              </dd>
              <dt>{{ s('fp.lastUpdate') }}</dt>
              <dd>
                <span :class="[ne.old ? 'lastknown' : 'muted small', 'nowrap']" :title="ne.title">{{ ne.text }}</span>
              </dd>
            </dl>
          </div>
        </section>
        <section v-if="Be" class="fp-sec">
          <h3>
            <IconHourglass class="ic ic-sm" aria-hidden="true" />Command status</h3>
          <div class="b">
            <div
              class="cmd-status"
              :class="Be.status === 'sending' ? 'pending' : Be.status"
              :role="Ue || Be.status === 'confirmed' ? 'status' : 'alert'"
            >
              <IconHourglass v-if="Ue" class="ic" aria-hidden="true" />
              <IconCheckCircle v-else-if="Be.status === 'confirmed'" class="ic" aria-hidden="true" />
              <IconClock v-else-if="Be.status === 'timeout'" class="ic" aria-hidden="true" />
              <IconXCircle v-else class="ic" aria-hidden="true" />
              <div class="grow">
                <b>{{ s(`fp.cmd.${Be.status}`) }}</b>
                <div class="small">
                  {{ Ze }}<template v-if="Be.status === 'confirmed' &amp;&amp; Be.finishedAt">
                    · {{ s('fp.cmd.confirmedAt', { time: zt(Rt(Be.finishedAt)), s: ((Date.parse(Be.finishedAt) - Date.parse(Be.startedAt)) / 1e3).toFixed(1) }) }}</template>
                </div>
                <div v-if="Be.status === 'pending'" class="small muted">{{ s('fp.cmd.waited', { el: Qe.el, total: Qe.total }) }}</div>
                <div v-if="Be.status === 'timeout'" class="small">{{ s('fp.cmd.timeoutText') }}</div>
                <div v-if="Be.status === 'failed'" class="small">{{ s('fp.cmd.reason', { reason: bt(Be.reason) }) }}</div>
                <div v-if="Ue" class="progress indet" aria-hidden="true">
                  <span></span>
                </div>
                <div class="flow" style="margin-top: 6px">
                  <span v-for="(e, t) in Xe" :key="e" :class="{ on: t <= Ye }">{{ s(`fp.flow.${e}`) }}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section class="fp-sec">
          <h3>
            <IconPower class="ic ic-sm" aria-hidden="true" />{{ s('fp.ac.desired') }}</h3>
          <div class="b">
            <div class="row" style="margin: -2px 0 8px">
              <span class="tag mock">{{ Ee.label }}</span>
              <button type="button" class="link-btn small" @click="t.openGroup([_.id])">{{ s('fp.ac.groupLink') }}</button>
            </div>
            <template v-if="ze">
              <div class="note">
                <IconInfo class="ic" aria-hidden="true" />
                <div>
                  <b>{{ s('fp.ac.reviewTitle') }}</b> — {{ _.id }} {{ _.name }}</div>
              </div>
              <ul style="margin: 8px 0; padding-left: 18px">
                <li v-for="(e, t) in Ne" :key="t">
                  {{ vu[t] }}: <span class="mono">{{ t === 'overrideMin' ? '—' : Ke(t, x[t]) }}</span> → <b class="mono">{{ Ke(t, e) }}</b>
                </li>
              </ul>
              <div class="small muted">{{ s('fp.ac.reviewHint', { s: Ee.readbackTimeoutSec }) }}</div>
            </template>
            <template v-else>
              <div v-if="Oe" class="note lock" style="margin-bottom: 10px">
                <IconLock class="ic" aria-hidden="true" />
                <div>
                  <b>{{ s('fp.ac.cannot') }}</b> {{ Oe }}</div>
              </div>
              <div class="stack" style="gap: 10px">
                <div class="field">
                  <span class="lbl">On / Off</span>
                  <div class="seg" role="group" aria-label="power">
                    <button
                      v-for="e in [{ v: true, l: 'ON' }, { v: false, l: 'OFF' }]"
                      :key="e.l"
                      type="button"
                      :aria-pressed="Ae.power === e.v"
                      :disabled="!!Oe || !Ee.power.write"
                      @click="$e('power', e.v)"
                    >
                      {{ e.l }}</button>
                  </div>
                </div>
                <div v-if="Ee.setpoint.write" class="field">
                  <span class="lbl">{{ s('fp.ac.spRange', { min: Ee.setpoint.min, max: Ee.setpoint.max, step: Ee.setpoint.step }) }}</span>
                  <div class="row">
                    <div class="stepper">
                      <button type="button" :aria-label="s('fp.ac.spDown')" :disabled="!!Oe || !Ge" @click="tt(-1)">
                        <IconMinus class="ic" aria-hidden="true" />
                      </button>
                      <output aria-live="polite">{{ Bt(Ae.setpoint, 1) }} °C</output>
                      <button type="button" :aria-label="s('fp.ac.spUp')" :disabled="!!Oe || !Ge" @click="tt(1)">
                        <IconPlus class="ic" aria-hidden="true" />
                      </button>
                    </div>
                    <template v-if="Ge"></template>
                    <span v-else class="small muted">{{ s('fp.ac.noSp') }}</span>
                  </div>
                </div>
                <div v-else class="field">
                  <span class="lbl">{{ s('fp.ac.spReadOnly') }}</span>
                  <div class="row">
                    <b class="mono">{{ Bt(x.setpoint, 1) }} °C</b>
                  </div>
                </div>
                <div class="field">
                  <span class="lbl">
                    Mode <template v-if="Ee.mode.write"></template>
                    <template v-else>
                      — <i>{{ s('fp.ac.noModeWrite') }}</i>
                    </template>
                  </span>
                  <div class="seg" role="group" aria-label="mode">
                    <button
                      v-for="e in at"
                      :key="e.v"
                      type="button"
                      :aria-pressed="Ae.mode === e.v"
                      :disabled="!!Oe || !Ee.mode.write"
                      @click="$e('mode', e.v)"
                    >
                      {{ l(`bms.acModeLong.${e.v}`, e.label) }}</button>
                  </div>
                </div>
                <div class="field">
                  <span class="lbl">
                    Fan speed <template v-if="Ee.fan.write"></template>
                    <template v-else>
                      — <i>{{ s('fp.ac.noFanWrite') }}</i>
                    </template>
                  </span>
                  <div class="seg" role="group" aria-label="fan">
                    <button v-for="e in ot" :key="e.v" type="button" :aria-pressed="Ae.fan === e.v" :disabled="!!Oe || !Ee.fan.write" @click="$e('fan', e.v)">{{ e.label }}</button>
                  </div>
                </div>
                <div v-if="Ee.filterReset?.write" class="field">
                  <span class="lbl">Filter sign</span>
                  <div class="row">
                    <span class="st" :class="x.filter ? 'st-warn' : 'st-ok'">{{ x.filter ? 'Yes' : 'No' }}</span>
                    <button type="button" class="btn btn-sm" :disabled="!dt" @click="h.resetFilter(_.id)">{{ s('fp.ac.resetFilter') }}</button>
                    <span class="small muted">Administrator</span>
                  </div>
                </div>
                <div v-if="Ee.override.write" class="field">
                  <span class="lbl">{{ s('fp.ac.override') }}</span>
                  <div class="seg" role="group" aria-label="override">
                    <button v-for="e in st" :key="e.v" type="button" :aria-pressed="Ae.overrideMin === e.v" :disabled="!!Oe" @click="$e('overrideMin', e.v)">{{ e.label }}</button>
                  </div>
                </div>
              </div>
              <div class="fb-cmd" style="margin-top: 10px">
                <div class="h">{{ s('fp.ac.item') }}</div>
                <div class="h">{{ v.current ? 'Current feedback' : 'Last known' }}</div>
                <div class="h">Desired command</div>
                <template v-for="e in Ee.setpoint.write ? ['power', 'setpoint', 'mode', 'fan'] : ['power', 'mode', 'fan']">
                  <div>{{ vu[e] }}</div>
                  <div class="mono">{{ Ke(e, x[e]) }}</div>
                  <div class="mono" :class="{ chg: Ne[e] !== undefined }">{{ Ke(e, Ae[e]) }}</div>
                </template>
                <template v-if="Ee.override.write">
                  <div>{{ vu.overrideMin }}</div>
                  <div class="mono">{{ x.overrideUntil ? s('fp.ac.overrideOn') : '—' }}</div>
                  <div class="mono" :class="{ chg: Ne.overrideMin !== undefined }">{{ Ae.overrideMin ? Ke('overrideMin', Ae.overrideMin) : '—' }}</div>
                </template>
              </div>
            </template>
          </div>
        </section>
        <section class="fp-sec">
          <h3>
            <IconTrend class="ic ic-sm" aria-hidden="true" />{{ s('fp.trend24') }}</h3>
          <div class="b">
            <BmsFpTrend
              :dev-id="_.id"
              :series="[{ point: 'roomTemp', name: 'Room temp', unit: '°C', color: 'var(--ch-1)' }, { point: 'setpoint', name: 'Setpoint', unit: '°C', color: 'var(--ch-3)', step: true, dash: true }]"
            />
          </div>
        </section>
        <section class="fp-sec">
          <h3>
            <IconLog class="ic ic-sm" aria-hidden="true" />{{ s('fp.ac.activity') }}</h3>
          <div class="b">
            <ul v-if="ct.length" class="mini-list" style="margin: -10px -12px">
              <li v-for="e in ct" :key="e.id">
                <button type="button" @click="_t">
                  <span class="small mono">{{ zt(Rt(e.ts)) }}</span>
                  <span class="grow">
                    <div class="t1">{{ e.detail }}</div>
                    <div class="t2">{{ e.user }} · {{ bt(e.resultText) }}</div>
                  </span>
                </button>
              </li>
            </ul>
            <div v-else class="small muted">{{ s('fp.ac.noActivity') }}</div>
          </div>
        </section>
        <section class="fp-sec">
          <h3>
            <IconBell class="ic ic-sm" aria-hidden="true" />{{ s('fp.relatedAlarms') }}</h3>
          <div class="b">
            <BmsFpAlarms :dev-ids="[_.id]" />
          </div>
        </section>
      </template>
    </div>
    <div v-if="_.type === 'ac'" class="fp-foot" role="region" :aria-label="s('fp.foot.aria', { id: _.id })">
      <span class="fpf-tag">
        <b class="mono">{{ _.id }}</b>
        <span class="small muted">
          <template v-if="ze">{{ s('fp.foot.reviewN', { n: Re }) }}</template>
          <template v-else-if="Re">{{ s('fp.foot.editedN', { n: Re }) }}</template>
          <template v-else-if="Ue">{{ s('fp.foot.sent') }}</template>
          <template v-else>{{ s('fp.foot.none') }}</template>
        </span>
      </span>
      <span v-if="Ue" class="fpf-st pending">
        <IconHourglass class="ic ic-sm" aria-hidden="true" />{{ s('fp.foot.pending') }}</span>
      <span v-else-if="Oe" class="fpf-st lock" :title="Oe">
        <IconLock class="ic ic-sm" aria-hidden="true" />{{ s('fp.foot.locked') }}</span>
      <span class="fpf-b">
        <template v-if="ze">
          <button type="button" class="btn" @click="t.review = null">{{ s('fp.foot.back') }}</button>
          <button type="button" class="btn btn-primary" :disabled="!!Oe" @click="pt">
            <IconCheck class="ic ic-sm" aria-hidden="true" />{{ s('fp.foot.confirm') }}</button>
        </template>
        <template v-else>
          <button type="button" class="btn" :disabled="!Re" @click="t.clearDraft(_.id)">{{ s('fp.foot.clear') }}</button>
          <button type="button" class="btn btn-primary" :disabled="!ut" @click="t.review = _.id">
            {{ s('fp.foot.review') }}<template v-if="Re"> ({{ Re }})</template>
          </button>
        </template>
      </span>
    </div>
  </aside>
</template>
