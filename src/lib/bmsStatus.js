import {
  IconAc,
  IconBox,
  IconCheckCircle,
  IconClock,
  IconDroplet,
  IconFactory,
  IconFire,
  IconGauge,
  IconHourglass,
  IconMeter,
  IconSiren,
  IconSnow,
  IconSolar,
  IconTank,
  IconTemp,
  IconUnknown,
  IconWind,
  IconXCircle,
} from '../components/icons.js'
import {
  G as zt,
  J as un,
  K as Rt,
  W as vn,
  Z as nn,
  _ as en,
  be as on,
  h as _n,
  q as Bt,
  x as qt,
  xe as hn,
} from './bms.js'
const Jl = {
  ok: 'var(--st-ok)',
  run: 'var(--st-run)',
  off: 'var(--st-off-bd)',
  warn: 'var(--st-warn)',
  alarm: 'var(--st-alarm)',
  offline: 'var(--st-offline-bd)',
  unknown: 'var(--st-unknown-bd)',
  stale: 'var(--st-stale)',
}
const Yl = {
  critical: 'var(--st-alarm)',
  alarm: 'color-mix(in srgb, var(--st-alarm) 55%, var(--surface))',
  warning: 'var(--st-warn)',
}
const Xl = (e) => on[e] ?? 'unknown'
const Zl = (e) => hn[e] ?? 1
const Ql = {
  solar: 'solar',
  comp: 'wind',
  chiller: 'snow',
  purewater: 'droplet',
  wastewater: 'droplet',
  pal: 'box',
  line: 'factory',
  fm: 'factory',
  tank: 'tank',
  scr: 'wind',
}
const $l = {
  temp: 'temp',
  pm: 'meter',
  alarm: 'siren',
  fire_panel: 'fire',
  fire_zone: 'fire',
  ac: 'ac',
  util: 'gauge',
  mach: 'factory',
}
const eu = (e) => (e.kind && Ql[e.kind]) || $l[e.type]
const tu = {
  normal: 'checkCircle',
  running: 'power',
  idle: 'pause',
  off: 'powerOff',
  warning: 'warn',
  trouble: 'warn',
  supervisory: 'info',
  alarm: 'alarm',
  fault: 'alarm',
  fire: 'fire',
  offline: 'linkOff',
  unknown: 'unknown',
}
const nu = {
  ac: 'ac',
  temp: 'temp',
  pm: 'meter',
  alarm: 'siren',
  fire: 'fire',
  util: 'gauge',
  mach: 'factory',
}
const ru = {
  running: 'run',
  normal: 'ok',
  off: 'off',
  idle: 'off',
  warning: 'warn',
  trouble: 'warn',
  supervisory: 'warn',
  alarm: 'alarm',
  fault: 'alarm',
  fire: 'alarm',
}
const iu = (e) => ru[e] ?? 'unk'
function au(e, t) {
  const n = () => ({
    run: 0,
    ok: 0,
    off: 0,
    warn: 0,
    alarm: 0,
  })
  const r = n()
  const i = n()
  let a = 0
  let o = 0
  let s = null
  for (let n of t) {
    const t = e.state(n.id)
    if (t.current) {
      const e = iu(t.status)
      if (e !== 'unk') r[e]++
    } else {
      if ((t.status === 'offline' ? a++ : o++, t.lastStatus)) {
        const e = iu(t.lastStatus)
        if (e !== 'unk') i[e]++
      }
      if (t.lastTs) s = Math.max(s ?? 0, t.lastTs)
    }
  }
  return {
    ...r,
    offline: a,
    unk: o,
    nc: a + o,
    total: t.length,
    last: i,
    lastTs: s,
  }
}
function ou(e, t) {
  const n = en.find((e) => e.type === 'fire_panel')
  const r = n ? e.state(n.id) : null
  const i = en.filter((e) => e.type === 'fire_zone')
  const a = t.alarms.filter(
    (e) =>
      e.active &&
      en.some((t) => t.id === e.deviceId && t.type.startsWith('fire')) &&
      !/:unknown$/.test(e.key),
  )
  const o = !!r?.current
  return {
    panel: n,
    st: r,
    zones: i,
    status: o ? r.status : 'unknown',
    activeFire: a.filter((e) => /:fire$/.test(e.key)),
    active: a,
    unconfirmed: !o && a.length > 0,
  }
}
function su(e, t) {
  if (!e)
    return {
      kind: 'nodata',
      ts: null,
    }
  const n = e.lastTs ?? Rt(e.lastUpdated)
  if (e.current && e.quality === 'good' && e.status !== 'unknown')
    return {
      kind: e.value == null && e.valueText === '—' ? 'nodata' : 'current',
      ts: n,
    }
  const r =
    e.cause ??
    (t ? (e.quality === 'stale' ? 'age' : e.quality === 'offline' ? 'device' : 'unknown') : 'gateway')
  return r === 'nodata' || (e.value == null && !n)
    ? {
        kind: 'nodata',
        ts: null,
      }
    : r === 'reconnect'
      ? {
          kind: 'awaiting',
          ts: n,
        }
      : r === 'age'
        ? {
            kind: 'stale',
            ts: n,
          }
        : {
            kind: 'lastknown',
            ts: n,
          }
}
function cu(e, t) {
  return e.kind === 'current'
    ? t('bmsView.now')
    : e.kind === 'nodata'
      ? t('bms.vq.nodata')
      : t(`bms.vq.${e.kind}`, {
          time: vn(e.ts),
        })
}
function lu(e, t, n, r, i, a) {
  const o = su(e, t)
  const s = r == null || r === '' ? '—' : `${r}${i ? ' ' + i : ''}`
  const c = e?.causeText ? ` (${a(e.causeText.key, e.causeText.params)})` : ''
  const l = o.ts ? vn(o.ts) : '—'
  return o.kind === 'current'
    ? a('bmsView.vqs.current', {
        label: n,
        v: s,
        upd: o.ts ? zt(o.ts) : '—',
      })
    : o.kind === 'nodata'
      ? a('bmsView.vqs.nodata', {
          label: n,
        })
      : a(`bmsView.vqs.${o.kind}`, {
          label: n,
          v: s,
          time: l,
          why: c,
        })
}
function uu(e, t, n) {
  const r = su(e, t)
  return r.kind === 'current' ? n('bmsView.now') : r.ts ? vn(r.ts) : '—'
}
function du(e, t) {
  const n = en.filter((e) => e.areaId === t && e.type !== 'fire_zone')
  const r = en.filter((e) => e.type === 'fire_zone' && e.areaIds?.includes(t))
  const i = n.map((t) => ({
    d: t,
    st: e.state(t.id),
  }))
  const a = r.map((t) => ({
    d: t,
    st: e.state(t.id),
  }))
  const o = i.filter((e) => e.d.type !== 'fire_panel').concat(a)
  const s = e
    .currentAlarms()
    .filter((e) => e.active && (e.areaId === t || r.some((t) => t.id === e.deviceId)))
  const c = i.filter((e) => e.d.type === 'temp')
  const l = a.some((e) => e.st.status === 'fire') || s.some((e) => /:fire$/.test(e.key))
  const u =
    o.some((e) => ['alarm', 'fault', 'fire'].includes(e.st.status)) ||
    s.some((e) => e.severity !== 'warning' && !/:(comm|unknown)$/.test(e.key))
  const d = o.some((e) => ['warning', 'trouble', 'supervisory'].includes(e.st.status))
  const f = o.filter((e) => e.st.status === 'offline').length
  const p = o.some((e) => e.st.status === 'unknown' && (e.st.quality !== 'stale' || e.d.type === 'fire_zone'))
  const m = o.some((e) => e.st.quality === 'stale' && e.d.type !== 'fire_zone')
  const h = l ? 'fire' : u ? 'alarm' : d ? 'warn' : f ? 'offline' : p ? 'unknown' : m ? 'stale' : 'ok'
  return {
    devs: n,
    states: i,
    zones: a,
    alarms: s,
    temps: c,
    acs: i.filter((e) => e.d.type === 'ac'),
    fire: l,
    hasAlarm: u,
    hasWarn: d,
    offline: f,
    unknown: p,
    stale: m,
    cls: h,
  }
}
const fu = (e, t) => t(`bmsView.area.${e}`)
function pu(e, t) {
  if (!e.gateway.connected) return t === qt.id ? 'offline' : 'unknown'
  const n = e.paths[t]
  return n ? (n.ownDown ? 'offline' : n.viaParent ? 'unknown' : 'normal') : 'unknown'
}
function mu(e, t) {
  const n = en.filter((e) => un(e.via).some((e) => e.id === t))
  const r = n.map((t) => e.rawState(t.id))
  return {
    n: n.length,
    bad: r.filter((e) => Zl(e.status) > 0).length,
    stale: r.filter((e) => e.quality === 'stale').length,
  }
}
const hu = (e) => _n.filter((t) => t.id !== qt.id && e.paths[t.id]?.ownDown)
function gu(e, t, n, r) {
  const i = n.devices[e.id]?.values ?? {}
  return e.type === 'temp'
    ? t.value == null
      ? '—'
      : `${t.valueText}°C · ${t.rhText}%`
    : e.type === 'pm'
      ? t.value == null
        ? '—'
        : `${t.valueText} kW`
      : e.type === 'fire_panel' || e.type === 'alarm'
        ? t.valueText
        : e.type === 'ac'
          ? t.status === 'fault'
            ? 'FAULT'
            : i.power
              ? `ON ${Bt(i.setpoint, 1)}°`
              : 'OFF'
          : e.type === 'util'
            ? t.value == null
              ? '—'
              : `${t.valueText} ${t.unit}`
            : e.type === 'mach'
              ? `${i.state ? r(`bms.machState.${i.state}`) : '—'}${e.kind === 'tank' ? ` ${t.valueText}%` : ''}`
              : ''
}
function _u(e, t, n, r, i) {
  const a = t.state(e.id)
  const o = n.devices[e.id]
  const s = su(a, n.gateway.connected)
  const c = !!(o?.values && Object.keys(o.values).length)
  let l = ''
  if (s.kind === 'current') {
    l = gu(e, a, n, r)
  } else
    s.kind !== 'nodata' &&
      c &&
      !/^fire|^alarm$/.test(e.type) &&
      o &&
      (l = gu(
        e,
        nn(
          e,
          {
            ...o,
            quality: 'good',
          },
          t.ctx,
        ),
        n,
        r,
      ))
  if (!l || l === '—') l = ''
  const u = s.ts ? vn(s.ts) : ''
  const d = r(`bms.status.${a.status}`)
  const f = a.causeText ? ` (${r(a.causeText.key, a.causeText.params)})` : ''
  const p = {
    id: e.id,
    val: l,
    t: u,
    st: d,
    why: f,
    read: s.ts ? zt(s.ts) : '',
  }
  const m = (e) => r(`bmsView.lbl.${e}`, p)
  let h
  let g
  let _
  switch (s.kind) {
    case 'current':
      h = l ? `${e.id} · ${l}` : e.id
      g = e.id
      _ = m(l ? (s.ts ? 'curValTs' : 'curVal') : s.ts ? 'curTs' : 'cur')
      break
    case 'stale':
      h = m(l ? 'staleVal' : 'stale') + (u ? ` · ${u}` : '')
      g = m('staleShort') + (u ? ` ${u}` : '')
      _ = m(l ? 'staleSentVal' : 'staleSent')
      break
    case 'awaiting':
      h = m('await') + (l ? ` · ${m('lastVal')}` : '') + (u ? ` · ${u}` : '')
      g = m('await')
      _ = m(l ? 'awaitSentVal' : 'awaitSent')
      break
    case 'lastknown':
      h = l ? m('lastVal2') + (u ? ` · ${u}` : '') : `${e.id} · ${d}${u ? ` · ${m('readAt')}` : ''}`
      g = m('lastShort') + (u ? ` ${u}` : '')
      _ = m(l ? 'lastSentVal' : 'lastSent')
      break
    default:
      h = g = m('nodata')
      _ = m('nodataSent')
  }
  return {
    kind: s.kind,
    ts: s.ts,
    val: l,
    text: h,
    short: g,
    sentence: _,
    aria: `${e.id} ${e.name} — ${i} · ${_}`,
  }
}
const vu = {
  power: 'On/Off',
  setpoint: 'Setpoint',
  mode: 'Mode',
  fan: 'Fan speed',
  overrideMin: 'Manual override',
  filter: 'Filter sign',
}
const yu = (e) => e.charAt(0).toUpperCase() + e.slice(1)
function bu(e, t, n) {
  if (t == null) return '—'
  if (e === 'power') return t ? 'ON' : 'OFF'
  if (e === 'setpoint') return `${Bt(t, 1)} °C`
  if (e === 'mode') return n(`bms.acMode.${t}`)
  if (e === 'fan') return yu(String(t))
  if (e === 'filter') return t ? 'Yes' : 'Reset'
  if (e === 'overrideMin') {
    const e = Number(t)
    const r = Math.floor(e / 60)
    return e < 60
      ? n('bmsUi.dur.min', {
          n: e,
        })
      : e % 60
        ? n('bmsUi.dur.hm', {
            h: r,
            m: e % 60,
          })
        : n('bmsUi.dur.h', {
            h: r,
          })
  }
  return String(t)
}
function xu(e, t, n = false) {
  const r = ['power', 'setpoint', 'mode', 'fan', 'overrideMin'].filter((t) => t in e)
  return n ? (r.length ? bu(r[0], e[r[0]], t) : '—') : r.map((n) => `${vu[n]} → ${bu(n, e[n], t)}`).join(', ')
}
const wu = {
  current: IconCheckCircle,
  lastknown: IconClock,
  stale: IconClock,
  awaiting: IconHourglass,
  nodata: IconUnknown,
}
const Eu = {
  ok: IconCheckCircle,
  pending: IconHourglass,
  failed: IconXCircle,
}
const Du = {
  temp: IconTemp,
  pm: IconMeter,
  alarm: IconSiren,
  fire_panel: IconFire,
  fire_zone: IconFire,
  ac: IconAc,
  util: IconGauge,
  mach: IconFactory,
}
const Ou = {
  solar: IconSolar,
  comp: IconWind,
  chiller: IconSnow,
  purewater: IconDroplet,
  wastewater: IconDroplet,
  pal: IconBox,
  line: IconFactory,
  fm: IconFactory,
  tank: IconTank,
  scr: IconWind,
}
const ku = (e) => (e.kind && Ou[e.kind]) || Du[e.type]
export { Eu, Jl, Xl, Yl, Zl, _u, au, cu, du, eu, fu, gu, hu, ku, lu, mu, nu, ou, pu, su, tu, uu, vu, wu, xu }
