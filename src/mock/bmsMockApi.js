import { ApiError } from '../api/http.js'
import {
  D as r,
  J as m,
  M as v,
  N as f,
  P as s,
  S as ie,
  T as d,
  W as re,
  _ as u,
  ce as te,
  h as ne,
  he as g,
  j as _,
  le as l,
  me as h,
  q as n,
  se as t,
  te as o,
  ue as p,
  ve as i,
  w as a,
  we as ee,
  x as c,
  z as y,
} from '../lib/bms.js'
import { ms as oe, ps as se } from '../lib/bmsScenarios.js'
import { Nl as b, Ol as ae, kl as x } from '../lib/energy.js'
import { fullName } from '../lib/format.js'
import { actionsFor } from '../lib/permission.js'
import {
  E as ce,
  _ as S,
  a as C,
  d as le,
  h as ue,
  t as de,
  v as fe,
  w as pe,
  x as me,
  y as he,
} from './mockDb.js'
const ve = 5000
const w = (e) => Math.round(e * 10) / 10
const T = (e) => Math.round(e * 100) / 100
function E(e) {
  let t = 2166136261
  for (let n = 0; n < e.length; n++) ((t ^= e.charCodeAt(n)), (t = Math.imul(t, 16777619)))
  t ^= t >>> 13
  t = Math.imul(t, 1540483477)
  t ^= t >>> 15
  return (t >>> 0) / 4294967296
}
function D(e, t, n) {
  const r = Math.floor(t / n)
  const i = (t - r * n) / n
  const a = E(`${e}:${r}`)
  const o = E(`${e}:${r + 1}`)
  const s = i * i * (3 - 2 * i)
  return a + (o - a) * s
}
const O = (e) => {
  const t = f(e)
  return {
    hf: t.h + t.mi / 60,
    dow: t.dow,
  }
}
function k(e) {
  const { hf: t, dow: n } = O(e)
  if (n === 0) return 0.04
  let r = 0
  if (t >= 5.5 && t < 6.5) {
    r = t - 5.5
  } else t >= 6.5 && t < 21.5 ? (r = 1) : t >= 21.5 && t < 22.5 && (r = 22.5 - t)
  if ((t >= 11.5 && t < 12.5) || (t >= 17.5 && t < 18)) r *= 0.55
  return Math.max(0.04, r)
}
function A(e) {
  const { hf: t, dow: n } = O(e)
  let r = 0
  if (t >= 7.5 && t < 8.5) {
    r = t - 7.5
  } else t >= 8.5 && t < 17.5 ? (r = 1) : t >= 17.5 && t < 19 && (r = 1 - (t - 17.5) / 1.5)
  if (t >= 12 && t < 13) r *= 0.8
  if (n === 6) {
    r *= 0.45
  } else n === 0 && (r *= 0.06)
  return r
}
const ye = (e) => {
  const { hf: t, dow: n } = O(e)
  return n === 0 ? 0 : Math.exp(-((t - 12) ** 2) / 0.4) + 0.5 * Math.exp(-((t - 18) ** 2) / 0.3)
}
const be = (e) => {
  const { hf: t } = O(e)
  return +(t < 6.2 || t > 18.4)
}
const j = (e, t, n = 25 * p, r = 0.2) => 1 - r / 2 + r * D(e, t, n)
const xe = (e) =>
  u.filter((t) => t.type === 'ac' && t.floorId === e).reduce((e, t) => e + (t.sim?.kw ?? 0), 0)
const Se = {
  comp1: (e) => (1 + 6 * k(e)) * j('c1', e),
  comp2: (e) => (1.4 + 8.6 * k(e)) * j('c2', e),
  chiller: (e) => (4 + 20 * Math.max(k(e), A(e) * 0.6)) * j('ch', e, 40 * p, 0.15),
  pcw: (e) => (3.2 + 1.2 * k(e)) * j('pcw', e, 30 * p, 0.1),
  hvacF1: (e) => (0.6 + xe('F1') * 0.72 * A(e)) * j('h1', e),
  hvacF2: (e) => (1.8 + xe('F2') * 0.72 * A(e)) * j('h2', e),
  fill: (e) => (2 + 26 * k(e)) * j('fm', e, 15 * p),
  conv: (e) => (1 + 6 * k(e)) * j('cv', e),
  pal: (e) => (0.5 + 7 * k(e)) * j('pal', e, 10 * p, 0.3),
  tank: (e) => (3 + 14 * k(e)) * j('tk', e, 20 * p, 0.3),
  scr: (e) => (6 + 9 * k(e)) * j('scr', e, 30 * p, 0.1),
  pw: (e) => (2.5 + 3 * k(e)) * j('pw', e),
  ww: (e) => (3 + 4 * k(e)) * j('ww', e),
  pump: (e) => 2 + 1.5 * D('pump', e, 12 * p),
  lp1: (e) => (1.5 + 6.5 * A(e)) * j('lp1', e),
  lp2: (e) => (1.2 + 5.8 * A(e)) * j('lp2', e),
  lraw: (e) => (1.8 + 4 * k(e)) * j('lraw', e, 60 * p, 0.05),
  lpst: (e) => (2.4 + 5 * k(e)) * j('lpst', e, 60 * p, 0.05),
  ship: (e) => (0.5 + 4 * k(e)) * j('ship', e, 10 * p, 0.4),
  srv: (e) => 4.2 + 0.6 * D('srv', e, 40 * p),
  lab: (e) => (1 + 8 * A(e)) * j('lab', e),
  qa: (e) => (1 + 5 * A(e)) * j('qa', e),
  pilot: (e) => (1 + 8 * A(e)) * j('pil', e, 20 * p, 0.4),
  wsh: (e) => (0.4 + 3 * A(e)) * j('wsh', e, 15 * p, 0.5),
  can: (e) => (1 + 10 * ye(e)) * j('can', e),
  haz: (e) => 1.6 + 0.4 * D('haz', e, 30 * p),
  ext: (e) => (be(e) ? 3.2 : 0.3),
  UNMETERED: (e) => (3 + 5 * k(e)) * j('un', e),
}
const M = (e) => Se[e] ?? (() => 0)
const N = () => u.filter((e) => e.type === 'pm')
const P = () => N().filter((e) => e.meter?.role === 'sub')
const Ce = (e) => P().reduce((t, n) => t + M(n.meter?.profile ?? '')(e), 0) + M('UNMETERED')(e)
const F = (e, t) => {
  const n = a[e]
  return n?.meter?.role === 'main' ? Ce(t) : M(n?.meter?.profile ?? '')(t)
}
const we = 400
function Te(e, t) {
  const { hf: n } = O(t)
  if (n < 6.25 || n > 18.35) return 0
  const r = Math.sin((Math.PI * (n - 6.25)) / 12.1)
  const i = 0.62 + 0.38 * D('cloud', t, 35 * p)
  return e * 0.82 * r ** 1.25 * i
}
const Ee = ['AC-209', 'AC-210', 'AC-211', 'AC-212']
const I = class extends Error {
  reasonKey
  constructor(e) {
    super(e)
    this.reasonKey = e
  }
}
const De = class {
  rt = {}
  scenario = {}
  scenarioAt = Date.now()
  behavior = 'success'
  gw = {
    connected: true,
    lastSeen: Date.now(),
    downSince: null,
  }
  ac = {}
  acLog = {}
  recon = null
  bank = {}
  meterSwap = {
    id: '',
    at: 0,
    from: '',
    to: '',
  }
  pendingApply = []
  lastTick = 0
  epoch
  bankRun = {}
  bankTo = 0
  constructor(e = Date.now(), t) {
    this.epoch = t?.epoch ?? e
    for (let e of u.filter((e) => e.type === 'ac')) {
      const t = e.init ?? {
        power: false,
        setpoint: 25,
        mode: 'cool',
        fan: 'auto',
      }
      this.ac[e.id] = {
        ...t,
        filter: !!t.filter,
        fault: null,
        source: Ee.includes(e.id) ? 'Rotation' : 'Schedule',
        overrideUntil: null,
      }
      this.acLog[e.id] = [
        {
          t: 0,
          power: t.power,
          setpoint: t.setpoint,
        },
      ]
    }
    if (t) this.restore(t)
    this.buildEnergyBank(e)
    this.tick(e, true)
  }
  dump() {
    return {
      epoch: this.epoch,
      scenario: this.scenario,
      scenarioAt: this.scenarioAt,
      behavior: this.behavior,
      gw: this.gw,
      ac: this.ac,
      acLog: this.acLog,
      recon: this.recon,
      pendingApply: this.pendingApply,
    }
  }
  restore(e) {
    this.scenario = e.scenario ?? {}
    this.scenarioAt = e.scenarioAt ?? this.epoch
    this.behavior = e.behavior ?? 'success'
    if (e.gw)
      this.gw = {
        ...e.gw,
      }
    for (let [t, n] of Object.entries(e.ac ?? {}))
      this.ac[t] &&
        (this.ac[t] = {
          ...n,
        })
    for (let [t, n] of Object.entries(e.acLog ?? {}))
      this.acLog[t] && Array.isArray(n) && n.length && (this.acLog[t] = n)
    this.recon = e.recon ?? null
    this.pendingApply = Array.isArray(e.pendingApply) ? e.pendingApply : []
  }
  gatewayStatus() {
    return {
      ...c,
      connected: this.gw.connected,
      lastSeen: this.gw.lastSeen,
      downSince: this.gw.downSince,
      pollMs: ve,
    }
  }
  pathStatus() {
    const e = {}
    for (let t of ne) {
      const n = t.id === c.id ? this.gw.downSince : this.pathDownSince(t.id)
      const r = m(t.id)
        .slice(1)
        .map((e) => (e.id === c.id ? this.gw.downSince : this.pathDownSince(e.id)))
        .filter((e) => e != null)
      e[t.id] = {
        id: t.id,
        connected: !n && !r.length,
        ownDown: !!n,
        downSince: n ?? (r.length ? Math.min(...r) : null),
        viaParent: !n && r.length > 0,
      }
    }
    return e
  }
  writePoints(e, t, n) {
    if (!this.gw.connected) throw new I('plcDown')
    const r = a[e]
    if (r && this.devPathDown(r)) throw new I('diiiDown')
    if (this.rt[e]?.quality !== 'good') throw new I('notResponding')
    let i = this.behavior
    if (
      (i === 'partial' &&
        (i = ['AC-202', 'AC-206', 'AC-102'].includes(e)
          ? 'failed'
          : ['AC-203', 'AC-209', 'AC-105'].includes(e)
            ? 'timeout'
            : 'success'),
      i === 'failed')
    )
      throw new I('rejected')
    if (i === 'success')
      this.pendingApply.push({
        id: e,
        changes: t,
        applyAt: n + 1400 + E(`${e}:${n}`) * 2200,
      })
  }
  history(e, t, n, r, i, a) {
    const o = []
    const s = this.gapWindow(e.id, t, a)
    for (let c = Math.ceil(n / i) * i; c <= r; c += i)
      s.some(([e, t]) => c >= e && c <= t)
        ? o.push({
            t: c,
            v: null,
          })
        : o.push({
            t: c,
            v: this.valueAt(e, t, c, a),
          })
    return o
  }
  meterReadings(e, t, n) {
    const r = this.bank[e]
    if (!r) return []
    const i = []
    const a = this.meterGap(e)
    for (let e = y(t); e <= n; e += _) {
      const t = r.readings.get(e)
      if (!t) continue
      const n = a && e >= a[0] && e < a[1]
      i.push({
        t: e,
        v: n ? null : t.v,
        serial: t.serial,
      })
    }
    return i
  }
  setScenario(e, t) {
    const n = this.gw.connected === false ? this.gw.downSince : null
    this.scenario = e
    this.scenarioAt = t
    this.recon = e.reconnectFromMin
      ? {
          at: t,
          lostAt: t - e.reconnectFromMin * p,
        }
      : n && !e.gatewayDownMin
        ? {
            at: t,
            lostAt: n,
          }
        : null
    this.gw.connected = !e.gatewayDownMin
    this.gw.downSince = e.gatewayDownMin ? t - e.gatewayDownMin * p : null
    if (this.gw.connected) this.gw.lastSeen = t
    this.tick(t, true)
  }
  scenarioPastAlarms() {
    const e = this.meterGap(ie)
    return e
      ? [
          {
            key: `${ie}:gap`,
            deviceId: ie,
            severity: 'warning',
            message: {
              key: 'bms.alarmMsg.meterGap',
            },
            startTs: e[0],
            rtnTs: e[1],
          },
        ]
      : []
  }
  seedHistory(e) {
    const t = s(e) - v
    const n = o['DAIKIN-VRV-MOCK']?.errorCodes['SIM-E01'] ?? ''
    const history = [
      {
        key: 'TH-203:rh:warning',
        deviceId: 'TH-203',
        severity: 'warning',
        message: {
          key: 'bms.alarmMsg.rh',
          params: {
            detail: '@bms.detail.rhHigh',
            value: '61',
            limit: '60',
          },
        },
        startTs: t + 14 * _ + 12 * p,
        rtnTs: t + 14 * _ + 51 * p,
        ackBy: 'Anan Chaiyaphum',
        ackTs: t + 14 * _ + 15 * p,
      },
      {
        key: 'AC-206:fault',
        deviceId: 'AC-206',
        severity: 'alarm',
        message: {
          key: 'bms.alarmMsg.acFault',
          params: {
            code: 'SIM-E01',
            text: n,
          },
        },
        startTs: t + 9 * _ + 40 * p,
        rtnTs: t + 11 * _ + 5 * p,
        ackBy: 'Anan Chaiyaphum',
        ackTs: t + 9 * _ + 44 * p,
      },
      {
        key: 'AL-PCW:alarm',
        deviceId: 'AL-PCW',
        severity: 'alarm',
        message: {
          key: 'bms.alarmMsg.contact',
          params: {
            tag: 'PCW',
            tb: 'TB-6',
            desc: 'PCW — Process Cooling Water',
          },
        },
        startTs: t + 7 * _ + 18 * p,
        rtnTs: t + 7 * _ + 46 * p,
        ackBy: 'Anan Chaiyaphum',
        ackTs: t + 7 * _ + 21 * p,
      },
      {
        key: 'FZ-6:trouble',
        deviceId: 'FZ-6',
        severity: 'alarm',
        message: {
          key: 'bms.alarmMsg.fireZone',
          params: {
            state: '@bms.fireState.trouble',
            name: 'Zone 6 – 2F Processing / QA / Scrubber',
          },
        },
        startTs: t + 6 * _ + 2 * p,
        rtnTs: t + 6 * _ + 20 * p,
        ackBy: 'Ekachai Srisuk',
        ackTs: t + 6 * _ + 9 * p,
      },
      {
        key: 'TH-204:rh:warning',
        deviceId: 'TH-204',
        severity: 'warning',
        message: {
          key: 'bms.alarmMsg.rh',
          params: {
            detail: '@bms.detail.rhHigh',
            value: '62',
            limit: '60',
          },
        },
        startTs: e - 3 * _ - 10 * p,
        rtnTs: e - 2 * _ - 25 * p,
      },
    ]
    // Reuse resolved demo incidents, with more frequent humidity and HVAC alarms.
    const pattern = [0, 1, 0, 2, 0, 1, 3, 0, 1, 2, 0]
    for (let daysAgo = 2; daysAgo <= 29; daysAgo++) {
      const count = [2, 4, 1, 3, 1, 5, 2, 6, 2][(daysAgo * 5) % 9]
      for (let i = 0; i < count; i++) {
        const source = history[pattern[(daysAgo + i * 3) % pattern.length]]
        const startTs = s(e) - daysAgo * v + (6 + i * 2) * _ + ((daysAgo * 13 + i * 7) % 60) * p
        history.push({
          ...source,
          startTs,
          ackTs: startTs + (source.ackTs - source.startTs),
          rtnTs: startTs + (source.rtnTs - source.startTs),
        })
      }
    }
    return history
  }
  offlineSince(e) {
    const t = this.scenario.offline?.[e]
    return t ? this.scenarioAt - t * p : null
  }
  pathDownSince(e) {
    const t = this.scenario.pathDown?.[e]
    return t ? this.scenarioAt - t * p : null
  }
  devPathDown(e) {
    const t = m(e.via)
      .filter((e) => e.id !== c.id)
      .map((e) => this.pathDownSince(e.id))
      .filter((e) => e != null)
    return t.length ? Math.min(...t) : null
  }
  tick(e, t = false) {
    this.extendEnergyBank(e)
    const n = this.pendingApply.filter((t) => t.applyAt <= e)
    this.pendingApply = this.pendingApply.filter((t) => t.applyAt > e)
    for (let e of n) this.applyAc(e.id, e.changes, e.applyAt)
    if (!(!t && !n.length && e - this.lastTick < 5000)) {
      this.lastTick = e
      for (let t of Object.values(this.ac))
        t.overrideUntil && t.overrideUntil <= e && ((t.overrideUntil = null), (t.source = 'Schedule'))
      if (this.gw.connected) this.gw.lastSeen = e
      u.forEach((t, n) => {
        const r = this.rt[t.id]
        const i = this.gw.connected ? this.devPathDown(t) : this.gw.downSince
        const a = this.offlineSince(t.id)
        if (i) {
          const e = Math.min(r?.lastUpdated ?? i, i)
          const n = r && r.lastUpdated <= i + 5000 ? r.values : this.values(t, a ?? i)
          this.rt[t.id] = {
            id: t.id,
            comm: 'unknown',
            quality: a ? 'offline' : 'stale',
            lastUpdated: a ? Math.min(a, e) : e,
            values: n,
          }
        } else if (a)
          this.rt[t.id] = {
            id: t.id,
            comm: 'offline',
            quality: 'offline',
            lastUpdated: a,
            values: this.values(t, a),
          }
        else if (this.recon && e < this.recon.at + 1500 + ((n * 733) % 9000)) {
          const e = Math.min(r?.lastUpdated ?? this.recon.lostAt, this.recon.lostAt)
          const n = r && r.lastUpdated <= this.recon.lostAt + 5000 ? r.values : this.values(t, e)
          this.rt[t.id] = {
            id: t.id,
            comm: 'online',
            quality: 'stale',
            awaiting: true,
            lastUpdated: e,
            values: n,
          }
        } else if (this.scenario.staleData?.[t.id]) {
          const e = this.scenarioAt - this.scenario.staleData[t.id] * p
          const n = r && r.lastUpdated <= e + 5000 ? r.values : this.values(t, e)
          this.rt[t.id] = {
            id: t.id,
            comm: 'online',
            quality: 'good',
            lastUpdated: e,
            values: n,
          }
        } else {
          const r = e - ((n * 397) % 3000)
          this.rt[t.id] = {
            id: t.id,
            comm: 'online',
            quality: 'good',
            lastUpdated: r,
            values: this.values(t, r),
          }
        }
      })
      if (this.recon && e > this.recon.at + 1500 + 9000) this.recon = null
    }
  }
  values(e, t) {
    switch (e.type) {
      case 'temp':
        return {
          temp: this.temp(e, t),
          rh: this.rh(e, t),
        }
      case 'ac': {
        const n = this.ac[e.id]
        return {
          power: n.power,
          setpoint: n.setpoint,
          mode: n.mode,
          fan: n.fan,
          fault: this.scenario.acFault?.[e.id] ?? n.fault,
          filter: n.filter,
          source: n.source,
          overrideUntil: n.overrideUntil ? new Date(n.overrideUntil).toISOString() : null,
          roomTemp: this.acRoom(e, t),
        }
      }
      case 'pm':
        return this.pmLive(e, t)
      case 'alarm':
        return {
          active: !!this.scenario.alarm?.[e.id],
        }
      case 'fire_zone':
        return {
          state: this.scenario.fire?.[e.id] ?? 'normal',
        }
      case 'fire_panel':
        return {
          comm: 'online',
          panelTrouble: false,
        }
      case 'util':
        return this.util(e, t)
      case 'mach':
        return this.mach(e, t)
      default:
        return {}
    }
  }
  temp(e, t) {
    const n = e.sim?.base ?? 25
    const { hf: r } = O(t)
    let i =
      n +
      1.2 * Math.sin((2 * Math.PI * (r - 9)) / 24) +
      (D(e.id, t, 15 * p) - 0.5) * 0.8 +
      (D(`${e.id}f`, t, 3 * p) - 0.5) * 0.15
    if (e.areaId.startsWith('2F-QA') || e.areaId === '2F-SAMP') i = n + (D(e.id, t, 15 * p) - 0.5) * 0.6
    const a = this.scenario.temp?.[e.id]
    if (a != null) {
      const e = this.scenarioAt - 50 * p
      if (t >= e) i += (a - n) * g((t - e) / (45 * p), 0, 1)
    }
    return w(i)
  }
  rh(e, t) {
    const n = e.sim?.rh ?? 60
    let r = n - (this.temp(e, t) - (e.sim?.base ?? 25)) * 2.2 + (D(`${e.id}rh`, t, 20 * p) - 0.5) * 5
    const i = this.scenario.rh?.[e.id]
    if (i != null) {
      const e = this.scenarioAt - 40 * p
      if (t >= e) r += (i - n) * g((t - e) / (35 * p), 0, 1)
    }
    return Math.round(g(r, 5, 99))
  }
  acAt(e, t) {
    const n = this.acLog[e] ?? []
    let r = n[0] ?? {
      t: 0,
      power: false,
      setpoint: 25,
    }
    for (let e of n) e.t <= t && (r = e)
    return r
  }
  acRoom(e, t) {
    const n = (E(e.id) - 0.5) * 0.8
    const r = 24.2 + (D(e.id, t, 20 * p) - 0.5) * 0.8
    const i = this.acAt(e.id, t)
    return w(r + n + (i.power ? (i.setpoint - 24.5) * 0.4 : 3.2 + 1.2 * A(t)))
  }
  hvacLive(e, t) {
    return u
      .filter((t) => t.type === 'ac' && t.floorId === e)
      .reduce((e, n) => {
        const r = this.ac[n.id]
        return r?.power
          ? e + (n.sim?.kw ?? 0) * (r.mode === 'fan' ? 0.22 : 1) * (0.62 + 0.3 * D(`${n.id}kw`, t, 9 * p))
          : e
      }, 0.4)
  }
  liveKw(e, t) {
    const n = e.meter?.profile ?? ''
    return n === 'hvacF1'
      ? this.hvacLive('F1', t)
      : n === 'hvacF2'
        ? this.hvacLive('F2', t)
        : n === 'main'
          ? P().reduce((e, n) => e + this.liveKw(n, t), 0) + M('UNMETERED')(t)
          : M(n)(t)
  }
  pmLive(e, t) {
    const n = this.liveKw(e, t)
    const r = e.meter?.phases ?? 3
    const i = 0.86 + 0.08 * D(`${e.id}pf`, t, 30 * p)
    const a = [0, 1, 2].slice(0, r).map((n) => 228.5 + 3 * D(`${e.id}v${n}`, t, 7 * p))
    const o = r === 3 ? [0.34, 0.31, 0.35] : [1]
    const s = a.map((e, t) => (n * 1000 * (o[t] ?? 0)) / (e * i))
    const c = y(t)
    const l = this.bank[e.id]
    const u = l?.readings.get(c) ?? l?.readings.get(c - 3600000)
    const d = u ? u.v + n * ((t - c) / _) : null
    return {
      kw: w(n),
      pf: T(i),
      vLN: a.map(w),
      vLL: r === 3 ? w((a[0] ?? 0) * Math.sqrt(3)) : null,
      amp: s.map(w),
      hz: T(49.97 + 0.06 * D(`${e.id}hz`, t, 2 * p)),
      kwhReading: d == null ? null : w(d),
      serial: u ? u.serial : '—',
    }
  }
  util(e, t) {
    const n = this.scenario.util?.[e.id] ?? {}
    const r = k(t)
    let i
    if (e.kind === 'solar') {
      const n = e.sim?.kwp ?? 0
      const r = Te(n, t)
      let a = 0
      for (let e = s(t); e < t; e += 15 * p) a += Te(n, e) * 0.25
      i = {
        state: r > 0.5 ? 'generating' : 'night',
        kw: w(r),
        kwhToday: w(a),
        pr: r > 0.5 ? T(0.78 + 0.06 * D('pr', t, 60 * p)) : null,
      }
    } else if (e.kind === 'comp') {
      const n = r > 0.3 && D(`${e.id}ld`, t, 240000) > (e.id === 'CMP-01' ? 0.25 : 0.45)
      const a = r <= 0.3 ? 'standby' : n ? 'load' : 'unload'
      const o = e.sim?.kw ?? 0
      i = {
        state: a,
        pressure: T(a === 'standby' ? 6.2 + 0.2 * D(e.id, t, 30 * p) : 6.85 + 0.35 * D(`${e.id}p`, t, 3 * p)),
        kw: w(a === 'load' ? o * (0.86 + 0.1 * D(`${e.id}k`, t, 6 * p)) : a === 'unload' ? o * 0.26 : 0),
        outletT: w(a === 'standby' ? 32 : 68 + 6 * D(`${e.id}t`, t, 10 * p)),
        hours: Math.round(18240 + ((t - 176e10) / _) * 0.55),
      }
    } else if (e.kind === 'chiller') {
      const e = Math.max(r, A(t) * 0.6) > 0.2
      i = {
        state: e ? 'running' : 'standby',
        supplyT: w(e ? 7 + 0.5 * D('chs', t, 8 * p) : 11.5),
        returnT: w(e ? 12 + 0.8 * D('chr', t, 9 * p) : 12.2),
        kw: w(e ? M('chiller')(t) : 0.8),
      }
    } else
      i =
        e.kind === 'purewater'
          ? {
              state: r > 0.3 ? 'running' : 'standby',
              cond: T(0.62 + 0.36 * D('cond', t, 25 * p)),
              flow: w(r > 0.3 ? 2.1 + 0.8 * D('pwf', t, 10 * p) : 0),
              tank: Math.round(62 + 26 * D('pwt', t, 70 * p)),
            }
          : {
              state: 'running',
              ph: w(6.9 + 0.7 * D('ph', t, 30 * p)),
              flow: w(1.4 + 1.2 * r * D('wwf', t, 10 * p)),
              level: Math.round(42 + 26 * D('wwl', t, 80 * p)),
            }
    return {
      ...i,
      ...n,
    }
  }
  mach(e, t) {
    const n = this.scenario.mach?.[e.id]
    const r = k(t)
    const i = s(t)
    let a = 0
    for (let e = i; e < t; e += 15 * p) a += k(e) > 0.5 ? 15 : 0
    let o
    if (e.kind === 'fm') {
      const n = Number(e.id.split('-')[1])
      const i = D(`${e.id}idle`, t, 20 * p) < 0.16
      const s = r < 0.5 ? 'stop' : i ? 'idle' : 'running'
      o = {
        state: s,
        count: Math.round(a * (16 + n) * 0.92),
        rate: s === 'running' ? 16 + n : 0,
      }
    } else if (e.kind === 'line')
      o = {
        state: r < 0.5 ? 'stop' : 'running',
        count: Math.round(a * 164 * 0.92),
        oee: r < 0.5 ? null : Math.round(72 + 12 * D('oee', t, 60 * p)),
      }
    else if (e.kind === 'pal')
      o = {
        state: r < 0.5 ? 'stop' : D('palI', t, 360000) < 0.3 ? 'idle' : 'running',
        count: Math.round((a * 164 * 0.92) / 1200),
      }
    else if (e.kind === 'tank') {
      const n = Number(e.id.split('-')[1])
      const i = 3 * _
      const a = ((t + n * 37 * p) % i) / i
      const s =
        r < 0.3 && n % 3
          ? 'idle'
          : a < 0.3
            ? 'filling'
            : a < 0.7
              ? 'holding'
              : a < 0.9
                ? 'discharging'
                : 'idle'
      const c =
        s === 'filling'
          ? (a / 0.3) * 88
          : s === 'holding'
            ? 88
            : s === 'discharging'
              ? 88 * (1 - (a - 0.7) / 0.2)
              : n % 3
                ? 4
                : 0
      o = {
        state: s,
        levelPct: Math.round(c),
        weightKg: Math.round((c / 100) * (e.sim?.cap ?? 0) * 1.04),
        agitator: s === 'holding',
      }
    } else
      o = {
        state: 'running',
        dp: Math.round(470 + 160 * D(`${e.id}dp`, t, 15 * p)),
      }
    if (n)
      Object.assign(
        o,
        typeof n == 'string'
          ? {
              state: n,
              code: 'SIM-M12',
            }
          : n,
      )
    return o
  }
  valueAt(e, t, n, r) {
    if (e.type === 'temp') return t === 'rh' ? this.rh(e, n) : this.temp(e, n)
    if (e.type === 'ac') {
      const r = this.acAt(e.id, n)
      if (t === 'roomTemp') return this.acRoom(e, n)
      if (t === 'setpoint') return r.setpoint
      if (t === 'power') return +!!r.power
    }
    if (e.type === 'pm') {
      const i = r - n < 360000 ? this.pmLive(e, n) : null
      if (t === 'kw') return w(i?.kw ?? F(e.id, n))
      const a = i ?? this.pmLive(e, n)
      const o = a.vLN?.[0] ?? 230
      const s = a.pf ?? 0.9
      if (t === 'pf') return s
      if (t === 'vLN') return o
      if (t === 'amp') return w((F(e.id, n) * 1000 * (e.meter?.phases === 3 ? 0.34 : 1)) / (o * s))
      if (t === 'hz') return a.hz ?? null
    }
    if (e.type === 'util' || e.type === 'mach') {
      const r = (e.type === 'util' ? this.util(e, n) : this.mach(e, n))[t]
      return typeof r == 'number' ? r : null
    }
    return null
  }
  gapWindow(e, t, n) {
    const r = []
    const i = this.offlineSince(e)
    if (i) r.push([i, n + p])
    if (this.gw.downSince) r.push([this.gw.downSince, n + p])
    const o = a[e]
    const s = o ? this.devPathDown(o) : null
    if (s) r.push([s, n + p])
    const c = this.meterGap(e)
    if (c && t === 'kw') r.push([c[0], c[1] - 1])
    return r
  }
  meterGap(e) {
    const t = this.scenario.pmGap
    if (!t || t.meter !== e) return null
    const n = y(this.scenarioAt)
    return [n - t.startH * _, n - t.endH * _]
  }
  applyAc(e, t, n) {
    const r = this.ac[e]
    const i = a[e]
    if (r && i && this.gw.connected && !this.offlineSince(e) && !this.devPathDown(i)) {
      if (t.power != null) r.power = t.power
      if (t.setpoint != null) r.setpoint = t.setpoint
      if (t.mode != null) r.mode = t.mode
      if (t.fan != null) r.fan = t.fan
      if (t.filter === false) r.filter = false
      if (t.overrideMin) {
        r.overrideUntil = n + t.overrideMin * p
        r.source = 'Manual override'
      } else r.source = 'Manual'
      this.acLog[e]?.push({
        t: n,
        power: r.power,
        setpoint: r.setpoint,
      })
      this.lastTick = 0
    }
  }
  buildEnergyBank(e) {
    const t = y(this.epoch - we * v)
    const n = 'DPM-16'
    const r = y(this.epoch - 58 * _)
    this.meterSwap = {
      id: n,
      at: r,
      from: 'SN-1604-A17',
      to: 'SN-1604-B02',
    }
    for (let e of N())
      ((this.bankRun[e.id] = {
        v: e.meter?.role === 'main' ? 4825300 : Math.round(20000 + E(e.id) * 480000),
        serial:
          e.id === n
            ? 'SN-1604-A17'
            : `SN-${e.id.slice(4)}04-${String(Math.round(E(`${e.id}s`) * 899) + 100)}`,
      }),
        (this.bank[e.id] = {
          readings: new Map(),
        }))
    this.bankTo = t - _
    this.extendEnergyBank(e)
  }
  extendEnergyBank(e) {
    const t = y(e)
    if (!this.bankTo || this.bankTo >= t) return
    const n = P()
    const r = N().find((e) => e.meter?.role === 'main')
    const i = M('UNMETERED')
    for (let e = this.bankTo + _; e <= t; e += _) {
      let t = 0
      for (let r of n) {
        const n = this.bankRun[r.id]
        if (r.id === this.meterSwap.id && e === this.meterSwap.at) {
          n.serial = this.meterSwap.to
          n.v = 0.5 * F(r.id, e - _ / 2)
        }
        this.bank[r.id].readings.set(e, {
          v: w(n.v),
          serial: n.serial,
        })
        const i = M(r.meter?.profile ?? '')
        const a = (i(e + _ / 4) + i(e + (3 * _) / 4)) / 2
        n.v += a
        t += a
      }
      if (((t += (i(e + _ / 4) + i(e + (3 * _) / 4)) / 2), r)) {
        const n = this.bankRun[r.id]
        this.bank[r.id].readings.set(e, {
          v: w(n.v),
          serial: n.serial,
        })
        n.v += t
      }
    }
    this.bankTo = t
  }
}
let L = null
const R = new Map(
  u
    .filter((e) => e.thresholds)
    .map((e) => [
      e.id,
      {
        ...e.thresholds,
      },
    ]),
)
he('bms-thresholds', R)
const z = new Map()
he('bms-layout', z)
const Oe = [
  {
    id: 'g-hvac',
    name: 'Air conditioning (HVAC)',
    color: x[0],
    meters: ['DPM-06', 'DPM-07'],
  },
  {
    id: 'g-util',
    name: 'Utility (Compressor / Chiller / Pump)',
    color: x[1],
    meters: ['DPM-02', 'DPM-03', 'DPM-04', 'DPM-05', 'DPM-15'],
  },
  {
    id: 'g-prod',
    name: 'Production (Filling / Tank / Palletizer)',
    color: x[2],
    meters: ['DPM-08', 'DPM-09', 'DPM-10', 'DPM-11', 'DPM-12'],
  },
  {
    id: 'g-water',
    name: 'Water treatment (Pure / Waste water)',
    color: x[3],
    meters: ['DPM-13', 'DPM-14'],
  },
  {
    id: 'g-light',
    name: 'Lighting & offices',
    color: x[4],
    meters: ['DPM-16', 'DPM-17', 'DPM-18', 'DPM-19', 'DPM-26', 'DPM-28'],
  },
  {
    id: 'g-lab',
    name: 'Lab / QA / Server / Pilot',
    color: x[5],
    meters: ['DPM-21', 'DPM-22', 'DPM-23', 'DPM-24'],
  },
  {
    id: 'g-log',
    name: 'Warehouse & logistics',
    color: x[6],
    meters: ['DPM-20', 'DPM-25', 'DPM-27'],
  },
]
const B = () => ({
  groups: structuredClone(Oe),
  tou: {
    ...b,
  },
})
const V = new Map([['cfg', B()]])
he('bms-energy', V)
const ke = () => V.get('cfg') ?? B()
let H = Ae()
function Ae() {
  return {
    devices: {},
    alarms: [],
    events: [],
    activity: [],
    commands: {},
    scenarioId: se,
    seq: 0,
  }
}
fe(() => {
  L = null
  H = Ae()
})
let U = null
me(
  'bms-runtime',
  () =>
    L
      ? {
          rt: {
            ...H,
            devices: {},
          },
          gw: L.dump(),
        }
      : U,
  (e) => {
    const t = e
    U = t && t.rt && t.gw ? t : null
  },
  () => {
    U = null
  },
)
const W = (e) => `${e}-${Date.now().toString(36)}-${(++H.seq).toString(36)}`
const G = (e, t) => ({
  key: e,
  params: t,
})
function je() {
  const e = pe()?.getItem(ue)
  return le.find((t) => t.username === e)
}
function Me() {
  const e = je()
  const t = C.find((t) => t.userId === e?.userId)
  return t
    ? {
        name: fullName(t),
        role: de.find((e) => e.positionCode === t.positionCode)?.positionName ?? '',
      }
    : {
        name: 'System',
        role: '',
      }
}
function K(e, t) {
  if (!pe()) return true
  const n = je()
  if (!n) return false
  const r = C.find((e) => e.userId === n.userId)
  return (
    de.find((e) => e.positionCode === r?.positionCode)?.deptCode === 'D001' ||
    actionsFor(n.permissions, e).includes(t)
  )
}
const q = () => new ApiError('FORBIDDEN', 'permission denied', 403)
function Ne(e, t) {
  const n = {
    id: e.id,
    comm: e.comm,
    quality: e.quality,
    lastUpdated: h(e.lastUpdated),
    values: e.values,
  }
  if (e.awaiting) n.awaiting = true
  if (e.quality === 'good' && t - e.lastUpdated > 30000) {
    n.quality = 'stale'
    n.staleBy = 'age'
  }
  return n
}
function J(e) {
  const t = Z(e)
  const n = t.gatewayStatus()
  const r = t.pathStatus()
  return {
    at: h(e),
    gateway: {
      ...n,
      lastSeen: n.lastSeen ? h(n.lastSeen) : null,
      downSince: n.downSince ? h(n.downSince) : null,
    },
    paths: Object.fromEntries(
      Object.entries(r).map(([e, t]) => [
        e,
        {
          ...t,
          downSince: t.downSince ? h(t.downSince) : null,
        },
      ]),
    ),
    devices: H.devices,
    thresholds: Object.fromEntries(R),
    alarms: H.alarms,
    events: H.events,
    commands: H.commands,
    scenarioId: H.scenarioId,
    behavior: t.behavior,
    scenarioAt: h(t.scenarioAt),
    layout: Y(),
    energy: ke(),
  }
}
const Y = () => Object.fromEntries(z)
function X(e) {
  const t = Z(e)
  t.tick(e)
  H.devices = Object.fromEntries(Object.entries(t.rt).map(([t, n]) => [t, Ne(n, e)]))
  Le(e)
  qe(e)
}
function Z(e) {
  if (!L) {
    const t = U
    U = null
    L = new De(e, t?.gw)
    const n = t ? null : oe.find((e) => e.id === se)
    if (n) {
      L.behavior = n.behavior ?? 'success'
      L.setScenario(n.sc, e)
    }
    if (t)
      H = {
        ...Ae(),
        ...t.rt,
        devices: {},
      }
    H.devices = Object.fromEntries(Object.entries(L.rt).map(([t, n]) => [t, Ne(n, e)]))
    if (t) {
      Le(e)
    } else {
      Le(e, true, n?.since)
      Re(L.seedHistory(e))
      Ve(e)
      if (n?.acked) Be(n.acked, e)
    }
  }
  return L
}
function Pe(e, t) {
  const n = a[e.deviceId]
  const r = {
    id: W('al'),
    key: e.key,
    deviceId: e.deviceId,
    severity: e.severity,
    message: e.message,
    startTs: h(t),
    active: true,
    rtnTs: null,
    acked: false,
    ackBy: null,
    ackTs: null,
    floorId: n?.floorId ?? 'F1',
    areaId: n?.areaId ?? null,
    system: n ? i(n) : 'comm',
  }
  H.alarms.unshift(r)
  H.events.unshift({
    ts: h(t),
    alarmId: r.id,
    kind: 'raise',
  })
  return r
}
function Fe(e) {
  const t = J(e)
  const r = ee(t)
  const i = []
  const a = c.id
  if (!t.gateway.connected)
    return (
      i.push({
        key: `${a}:comm`,
        deviceId: a,
        severity: 'alarm',
        message: G('bms.alarmMsg.gatewayDown'),
      }),
      i.push({
        key: 'FACP-01:unknown',
        deviceId: 'FACP-01',
        severity: 'alarm',
        message: G('bms.alarmMsg.fireUnknown'),
      }),
      {
        list: i,
        frozen: true,
      }
    )
  for (let e of ne)
    if (e.id !== c.id && t.paths[e.id]?.ownDown) {
      const t = u.filter((t) => m(t.via).some((t) => t.id === e.id)).length
      i.push({
        key: `${e.id}:comm`,
        deviceId: e.id,
        severity: 'alarm',
        message: G('bms.alarmMsg.pathDown', {
          name: e.name,
          n: t,
        }),
      })
    }
  for (let e of u) {
    const a = r.rawState(e.id)
    if (a.status === 'offline')
      i.push({
        key: `${e.id}:comm`,
        deviceId: e.id,
        severity: e.type.startsWith('fire') ? 'alarm' : 'warning',
        message: G('bms.alarmMsg.deviceOffline'),
      })
    else {
      if (e.type === 'temp' && (a.status === 'alarm' || a.status === 'warning')) {
        const t = R.get(e.id)
        if (!t) continue
        const r = a.status === 'alarm' ? 'alarm' : 'warning'
        if (/rh/i.test(a.detail.key)) {
          const o = a.status === 'alarm' ? t.rhAlarmHi : t.rhWarnHi
          i.push({
            key: `${e.id}:rh:${a.status}`,
            deviceId: e.id,
            severity: r,
            message: G('bms.alarmMsg.rh', {
              detail: `@${a.detail.key}`,
              value: n(a.rh, 0),
              limit: n(o, 0),
            }),
          })
        } else {
          const o = typeof a.value == 'number' && a.value >= t.warnHi
          const s = a.status === 'alarm' ? (o ? t.alarmHi : t.alarmLo) : o ? t.warnHi : t.warnLo
          i.push({
            key: `${e.id}:${o ? 'hi' : 'lo'}:${a.status}`,
            deviceId: e.id,
            severity: r,
            message: G('bms.alarmMsg.temp', {
              detail: `@${a.detail.key}`,
              value: a.valueText,
              limit: n(s, 1),
            }),
          })
        }
      }
      if (
        (e.type === 'alarm' &&
          a.status === 'alarm' &&
          i.push({
            key: `${e.id}:alarm`,
            deviceId: e.id,
            severity: /HAZ|N2|MDB/.test(e.tag ?? '') ? 'critical' : 'alarm',
            message: G('bms.alarmMsg.contact', {
              tag: e.tag ?? '',
              tb: e.tb ?? '',
              desc: e.desc ?? '',
            }),
          }),
        e.type === 'ac' && a.status === 'fault')
      ) {
        const n = t.devices[e.id]?.values.fault ?? ''
        const r = o[e.profile ?? '']?.errorCodes[n]
        i.push({
          key: `${e.id}:fault`,
          deviceId: e.id,
          severity: 'alarm',
          message: G('bms.alarmMsg.acFault', {
            code: n,
            text: r ?? '@bms.alarmMsg.unknownCode',
          }),
        })
      }
      if ((e.type === 'util' || e.type === 'mach') && (a.status === 'fault' || a.status === 'warning'))
        i.push({
          key: `${e.id}:${a.status}`,
          deviceId: e.id,
          severity: a.status === 'fault' ? 'alarm' : 'warning',
          message: G('bms.alarmMsg.deviceIssue', {
            name: e.name,
            detail: `@${a.detail.key}`,
            code: String(a.detail.params?.code ?? ''),
          }),
        })
      if (
        e.type === 'fire_zone' &&
        (a.status === 'fire' || a.status === 'trouble' || a.status === 'supervisory')
      )
        i.push({
          key: `${e.id}:${a.status}`,
          deviceId: e.id,
          severity: a.status === 'fire' ? 'critical' : a.status === 'trouble' ? 'alarm' : 'warning',
          message: G('bms.alarmMsg.fireZone', {
            state: `@bms.fireState.${a.status}`,
            name: e.name,
          }),
        })
      if (e.type === 'fire_panel' && a.status === 'unknown')
        i.push({
          key: 'FACP-01:unknown',
          deviceId: e.id,
          severity: 'alarm',
          message: G('bms.alarmMsg.fireUnknown'),
        })
    }
  }
  return {
    list: i,
    frozen: false,
  }
}
function Ie(e, t) {
  const n = L
  const r = a[e.deviceId]
  const i = R.get(e.deviceId)
  if (!n || !r || r.type !== 'temp' || !i) return t
  const [, o, s] = e.key.split(':')
  const c = o === 'rh' ? 'rh' : 'temp'
  const l = (e) =>
    o === 'rh'
      ? e >= (s === 'alarm' ? i.rhAlarmHi : i.rhWarnHi)
      : o === 'hi'
        ? e >= (s === 'alarm' ? i.alarmHi : i.warnHi)
        : e <= (s === 'alarm' ? i.alarmLo : i.warnLo)
  const u = 5 * p
  const d = n.history(r, c, t - 1440 * p, t, u, t)
  let f = t
  for (let e = d.length - 1; e >= 0; e--) {
    const t = d[e].v
    if (t == null || !l(t)) break
    f = d[e].t
  }
  return f
}
function Le(e, t = false, n) {
  const r = L
  if (!r) return
  const { list: i, frozen: o } = Fe(e)
  const s = J(e)
  const l = ee(s)
  const u = c.id
  const f = new Map(H.alarms.filter((e) => e.active).map((e) => [e.key, e]))
  const m = new Set(i.map((e) => e.key))
  for (let a of i) {
    if (f.has(a.key)) continue
    let i = e
    if (a.key === `${u}:comm` && r.gw.downSince) {
      i = r.gw.downSince
    } else
      d[a.deviceId] && s.paths[a.deviceId]?.downSince
        ? (i = Date.parse(s.paths[a.deviceId].downSince))
        : a.key.endsWith(':comm') && r.rt[a.deviceId] && (i = r.rt[a.deviceId].lastUpdated + 60000)
    if (/:(fire|trouble|alarm|fault)$/.test(a.key) && e - r.scenarioAt < 10000) i = r.scenarioAt - 3 * p
    if (t) i = n?.[a.deviceId] ? e - n[a.deviceId] * p : Math.min(i, Ie(a, e))
    Pe(a, Math.min(i, e))
  }
  for (let [t, n] of f)
    m.has(t) ||
      ((!o || t.startsWith(`${u}:`) || t === 'FACP-01:unknown') &&
        ((!o && a[n.deviceId] && l.pathDownFor(a[n.deviceId])) ||
          ((o || !s.devices[n.deviceId] || s.devices[n.deviceId].quality === 'good' || t.endsWith(':comm')) &&
            ((n.active = false),
            (n.rtnTs = h(e)),
            H.events.unshift({
              ts: h(e),
              alarmId: n.id,
              kind: 'rtn',
            })))))
}
function Re(e) {
  for (let t of e) {
    if (H.alarms.some((e) => e.key === t.key && Math.abs(Date.parse(e.startTs) - t.startTs) < 60000)) continue
    const e = Pe(t, t.startTs)
    H.events.shift()
    e.active = false
    e.rtnTs = h(t.rtnTs)
    H.events.push(
      {
        ts: h(t.startTs),
        alarmId: e.id,
        kind: 'raise',
      },
      {
        ts: h(t.rtnTs),
        alarmId: e.id,
        kind: 'rtn',
      },
    )
    if (t.ackBy && t.ackTs) {
      e.acked = true
      e.ackBy = t.ackBy
      e.ackTs = h(t.ackTs)
      H.events.push({
        ts: h(t.ackTs),
        alarmId: e.id,
        kind: 'ack',
        by: t.ackBy,
      })
    }
  }
  H.alarms.sort((e, t) => Date.parse(t.startTs) - Date.parse(e.startTs))
  H.events.sort((e, t) => Date.parse(t.ts) - Date.parse(e.ts))
}
function ze(e) {
  const t = le.find((t) => t.username === e)
  const n = C.find((e) => e.userId === t?.userId)
  return {
    user: n ? fullName(n) : e,
    role: de.find((e) => e.positionCode === n?.positionCode)?.positionName ?? '',
  }
}
function Be(e, t) {
  for (let n of H.alarms) {
    const r = n.active ? e[n.deviceId] : void 0
    if (!r || n.acked) continue
    const i = Math.min(Date.parse(n.startTs) + r.afterMin * p, t - p)
    const a = ze(r.by)
    n.acked = true
    n.ackBy = a.user
    n.ackTs = h(i)
    H.events.push({
      ts: h(i),
      alarmId: n.id,
      kind: 'ack',
      by: a.user,
    })
    H.activity.push({
      id: W('act'),
      ts: h(i),
      ...a,
      action: G('bms.action.ack'),
      deviceId: n.deviceId,
      detail: '',
      before: 'Unacknowledged',
      after: 'Acknowledged',
      result: 'ok',
      resultText: G('bms.result.saved'),
    })
  }
  H.events.sort((e, t) => Date.parse(t.ts) - Date.parse(e.ts))
  H.activity.sort((e, t) => Date.parse(t.ts) - Date.parse(e.ts))
}
function Ve(e) {
  const t = s(e)
  const n = t - v
  const r = ze
  const i = {
    result: 'ok',
    resultText: G('bms.result.saved'),
  }
  const a = [
    {
      ts: h(n + 6 * _ + 9 * p),
      ...r('engineer'),
      action: G('bms.action.ack'),
      deviceId: 'FZ-6',
      detail: '',
      before: 'Unacknowledged',
      after: 'Acknowledged',
      ...i,
    },
    {
      ts: h(n + 7 * _ + 21 * p),
      ...r('operator'),
      action: G('bms.action.ack'),
      deviceId: 'AL-PCW',
      detail: '',
      before: 'Unacknowledged',
      after: 'Acknowledged',
      ...i,
    },
    {
      ts: h(n + 7 * _ + 55 * p),
      ...r('operator'),
      action: G('bms.action.groupControl'),
      deviceId: 'AC-201',
      detail: 'On/Off: ON, Mode: Cool',
      before: 'On/Off: OFF',
      after: 'On/Off: ON, Mode: Cool',
      result: 'ok',
      resultText: G('bms.result.confirmed'),
    },
    {
      ts: h(n + 9 * _ + 44 * p),
      ...r('operator'),
      action: G('bms.action.ack'),
      deviceId: 'AC-206',
      detail: '',
      before: 'Unacknowledged',
      after: 'Acknowledged',
      ...i,
    },
    {
      ts: h(n + 13 * _ + 2 * p),
      ...r('engineer'),
      action: G('bms.action.tempThreshold'),
      deviceId: 'TH-203',
      detail: 'warnHi',
      before: '26.0',
      after: '25.0',
      result: 'ok',
      resultText: G('bms.result.savedNow'),
    },
    {
      ts: h(n + 14 * _ + 15 * p),
      ...r('operator'),
      action: G('bms.action.ack'),
      deviceId: 'TH-203',
      detail: '',
      before: 'Unacknowledged',
      after: 'Acknowledged',
      ...i,
    },
    {
      ts: h(n + 17 * _ + 40 * p),
      ...r('operator'),
      action: G('bms.action.acCommand'),
      deviceId: 'AC-103',
      detail: 'On/Off: OFF',
      before: 'On/Off: ON',
      after: 'On/Off: OFF',
      result: 'ok',
      resultText: G('bms.result.confirmed'),
    },
    {
      ts: h(n + 22 * _ + 5 * p),
      ...r('somchai'),
      action: G('bms.action.acCommand'),
      deviceId: 'AC-106',
      detail: 'Fan speed: High',
      before: 'Fan speed: Low',
      after: 'Fan speed: High',
      result: 'ok',
      resultText: G('bms.result.confirmed'),
    },
    {
      ts: h(t + 7 * _ + 48 * p),
      ...r('operator'),
      action: G('bms.action.groupControl'),
      deviceId: 'AC-101',
      detail: 'On/Off: ON, Mode: Cool',
      before: 'On/Off: OFF',
      after: 'On/Off: ON, Mode: Cool',
      result: 'ok',
      resultText: G('bms.result.confirmed'),
    },
    {
      ts: h(t + 8 * _ + 12 * p),
      ...r('operator'),
      action: G('bms.action.acCommand'),
      deviceId: 'AC-207',
      detail: 'Mode: Fan',
      before: 'Mode: Cool',
      after: 'Mode: Fan',
      result: 'failed',
      resultText: G('bms.result.timeout'),
    },
  ]
  for (let t of a)
    Date.parse(t.ts) < e &&
      H.activity.push({
        id: W('act'),
        ...t,
      })
  H.activity.sort((e, t) => Date.parse(t.ts) - Date.parse(e.ts))
}
function Q(e, t = Date.now()) {
  const n = Me()
  const r = {
    id: W('act'),
    ts: h(t),
    user: n.name,
    role: n.role,
    ...e,
  }
  H.activity.unshift(r)
  return r
}
function He(e, t) {
  const n = a[e]
  if (!n || n.type !== 'ac') return G('bms.reason.monitoringOnly')
  if (!K('hvac', 'edit')) return G('bms.reason.noPermission')
  const r = J(t)
  if (!r.gateway.connected) return G('bms.reason.gatewayDown')
  const i = ee(r).pathDownFor(n)
  if (i)
    return G('bms.reason.pathDown', {
      name: d[i]?.name ?? i,
    })
  const o = r.devices[e]
  if (!o || o.quality === 'offline') return G('bms.reason.offline')
  if (o.awaiting) return G('bms.reason.awaiting')
  if (o.quality !== 'good')
    return G('bms.reason.notFresh', {
      time: re(o.lastUpdated ? Date.parse(o.lastUpdated) : null),
    })
  const s = H.commands[e]
  return s && (s.status === 'sending' || s.status === 'pending') ? G('bms.reason.pendingCmd') : null
}
const Ue = ['power', 'setpoint', 'mode', 'fan', 'overrideMin', 'filter']
function We(e) {
  return Ue.filter((t) => t in e)
    .map((t) => {
      const r = e[t]
      return r == null
        ? `${Ge[t]}: —`
        : t === 'power'
          ? `On/Off: ${r ? 'ON' : 'OFF'}`
          : t === 'setpoint'
            ? `Setpoint: ${n(r, 1)} °C`
            : t === 'overrideMin'
              ? `Manual override: ${r} min`
              : t === 'filter'
                ? `Filter sign: ${r ? 'Yes' : 'Reset'}`
                : `${Ge[t]}: ${String(r).charAt(0).toUpperCase()}${String(r).slice(1)}`
    })
    .join(', ')
}
const Ge = {
  power: 'On/Off',
  setpoint: 'Setpoint',
  mode: 'Mode',
  fan: 'Fan speed',
  overrideMin: 'Manual override',
  filter: 'Filter sign',
}
function Ke(e, t) {
  const n = H.devices[e]?.values
  return n
    ? Object.keys(t).every((e) =>
        e === 'setpoint'
          ? Math.abs((n.setpoint ?? 0) - (t.setpoint ?? 0)) < 0.01
          : e === 'overrideMin'
            ? n.source === 'Manual override'
            : n[e] === t[e],
      )
    : false
}
function $(e, t, n, r = null) {
  if (e.status !== 'sending' && e.status !== 'pending') return
  e.status = t
  e.reason = r
  e.finishedAt = h(n)
  const i = H.activity.find((t) => t.cmdId === e.id)
  if (i) {
    i.result = t === 'confirmed' ? 'ok' : 'failed'
    i.resultText =
      t === 'confirmed'
        ? G('bms.result.confirmed')
        : t === 'timeout'
          ? G('bms.result.timeout')
          : G('bms.result.failed', {
              reason: r ? `@${r.key}` : '',
            })
  }
}
function qe(e) {
  for (let t of Object.values(H.commands))
    t.status === 'pending' &&
      (Ke(t.deviceId, t.changes)
        ? $(t, 'confirmed', e)
        : t.timeoutAt && Date.parse(t.timeoutAt) <= e && $(t, 'timeout', e))
}
function Je(e, t, n, r) {
  const i = He(e, r)
  const s = H.devices[e]?.values ?? {}
  const c = {}
  for (let e of Object.keys(t))
    e !== 'overrideMin' &&
      Object.assign(c, {
        [e]: s[e],
      })
  const l = {
    id: W('cmd'),
    deviceId: e,
    changes: t,
    before: c,
    startedAt: h(r),
    status: 'sending',
    reason: null,
    finishedAt: null,
    groupId: n,
    timeoutAt: null,
  }
  if (
    (Q(
      {
        action: G(n ? 'bms.action.groupControl' : 'bms.action.acCommand'),
        deviceId: e,
        detail: We(t),
        before: We(c),
        after: We(t),
        result: 'pending',
        resultText: G('bms.result.pending'),
        cmdId: l.id,
      },
      r,
    ),
    (H.commands[e] = l),
    i)
  ) {
    $(l, 'failed', r, i)
    const e = H.activity.find((e) => e.cmdId === l.id)
    if (e)
      e.resultText = G('bms.result.notSent', {
        reason: `@${i.key}`,
      })
    return l
  }
  try {
    L?.writePoints(e, t, r)
    l.status = 'pending'
    const n = o[a[e]?.profile ?? '']
    l.timeoutAt = h(r + (n?.readbackTimeoutSec ?? 12) * 1000)
  } catch (e) {
    $(l, 'failed', r, G(`bms.reason.${e instanceof I ? e.reasonKey : 'unknownCause'}`))
  }
  return l
}
function Ye(t, n) {
  const r = oe.find((e) => e.id === t)
  if (!r) throw new ApiError('NOT_FOUND', 'scenario not found', 404)
  const i = Z(n)
  i.behavior = r.behavior ?? 'success'
  H.scenarioId = t
  i.setScenario(r.sc, n)
  Re(i.scenarioPastAlarms())
  X(n)
}
const Xe = ['alarmLo', 'warnLo', 'warnHi', 'alarmHi', 'rhWarnHi', 'rhAlarmHi']
const Ze = ce({
  async snapshot() {
    const e = Date.now()
    X(e)
    return S(J(e))
  },
  async ackAlarms(e) {
    if (!K('alarm-center', 'edit')) throw q()
    const t = Date.now()
    X(t)
    const n = Me()
    let r = 0
    for (let i of e) {
      const e = H.alarms.find((e) => e.id === i)
      if (e && !e.acked) {
        e.acked = true
        e.ackBy = n.name
        e.ackTs = h(t)
        r++
        H.events.unshift({
          ts: h(t),
          alarmId: e.id,
          kind: 'ack',
          by: n.name,
        })
        Q(
          {
            action: G('bms.action.ack'),
            deviceId: e.deviceId,
            detail: '',
            before: 'Unacknowledged',
            after: 'Acknowledged',
            result: 'ok',
            resultText: G('bms.result.saved'),
          },
          t,
        )
      }
    }
    return S({
      n: r,
    })
  },
  async sendCommand(t, n, r) {
    if (
      'filter' in n
        ? !K('monitoring-setting', 'edit')
        : !K('hvac', 'edit') && !K('ac-zone', 'edit') && !K('ac-rotation', 'edit')
    )
      throw q()
    const i = o[a[t]?.profile ?? '']
    const s =
      i &&
      Object.keys(n).find(
        (e) => (e === 'setpoint' || e === 'mode' || e === 'fan' || e === 'power') && !i[e].write,
      )
    if (s)
      throw new ApiError('VALIDATION', `${s} is read only for this A/C`, 422, {
        [s]: 'readOnly',
      })
    const c = Date.now()
    X(c)
    return S(Je(t, n, r ?? null, c))
  },
  async history(t, n, r, i, o) {
    const s = a[t]
    if (!s) throw new ApiError('NOT_FOUND', 'device not found', 404)
    const c = Date.now()
    const l = Z(c).history(s, n, Date.parse(r), Date.parse(i), Math.max(o, p), c)
    return S(
      l.map((e) => ({
        t: h(e.t),
        v: e.v,
      })),
    )
  },
  async meterReadings(e, t, n) {
    const r = Z(Date.now())
    return S(
      r.meterReadings(e, Date.parse(t), Date.parse(n)).map((e) => ({
        t: h(e.t),
        v: e.v,
        serial: e.serial,
      })),
    )
  },
  async activity() {
    X(Date.now())
    return S(H.activity)
  },
  async setThreshold(t, r, i) {
    if (!K('monitoring-setting', 'edit')) throw q()
    const a = R.get(t)
    if (!a || !Xe.includes(r)) throw new ApiError('NOT_FOUND', 'threshold not found', 404)
    if (!Number.isFinite(i))
      throw new ApiError('VALIDATION_ERROR', 'value is not a number', 400, {
        [r]: 'required',
      })
    const o = {
      ...a,
      [r]: i,
    }
    if (!(o.alarmLo < o.warnLo && o.warnLo < o.warnHi && o.warnHi < o.alarmHi))
      throw new ApiError('INVALID_THRESHOLD', 'temperature thresholds must be in order', 400)
    if (!(o.rhWarnHi > 0 && o.rhWarnHi < o.rhAlarmHi && o.rhAlarmHi <= 100))
      throw new ApiError('INVALID_RH_THRESHOLD', 'humidity thresholds must be in order', 400)
    R.set(t, o)
    const s = r.startsWith('rh')
    const c = (e) => (s ? `${n(e, 0)} %RH` : `${n(e, 1)} °C`)
    const l = Date.now()
    Q(
      {
        action: G(s ? 'bms.action.rhThreshold' : 'bms.action.tempThreshold'),
        deviceId: t,
        detail: r,
        before: c(a[r]),
        after: c(i),
        result: 'ok',
        resultText: G('bms.result.savedNow'),
      },
      l,
    )
    X(l)
    return S(o)
  },
  async applyScenario(e) {
    Ye(e, Date.now())
    return S(void 0)
  },
  async setBehavior(e) {
    Z(Date.now()).behavior = e
    return S(void 0)
  },
  async moveDevice(n, i, o) {
    if (!K('floor-plan', 'edit')) throw q()
    const s = a[n]
    if (!s) throw new ApiError('NOT_FOUND', 'device not found', 404)
    if (!Number.isFinite(i) || !Number.isFinite(o))
      throw new ApiError('VALIDATION_ERROR', 'invalid position', 400, {
        x: 'required',
      })
    const c = te(i, o)
    const u = t(n)
    if (c[0] === u.posM[0] && c[1] === u.posM[1]) {
      z.delete(n)
    } else z.set(n, c)
    const d = r(s.floorId, c[0], c[1])
    Q({
      action: G('bms.action.layout'),
      deviceId: n,
      detail: '',
      before: '',
      after: `${n} → ${c[0]}, ${c[1]} m (${d ? d.name : 'outside rooms'})`,
      result: 'ok',
      resultText: G('bms.result.saved'),
    })
    l(Y())
    return S(Y())
  },
  async resetLayout(e) {
    if (!K('floor-plan', 'edit')) throw q()
    if (e) {
      if (!z.delete(e)) return S(Y())
      Q({
        action: G('bms.action.layout'),
        deviceId: e,
        detail: '',
        before: '',
        after: `${e} back to the drawing position`,
        result: 'ok',
        resultText: G('bms.result.saved'),
      })
    } else {
      const e = z.size
      z.clear()
      Q({
        action: G('bms.action.layout'),
        deviceId: '—',
        detail: '',
        before: `${e} moved`,
        after: 'All devices back to the drawing positions',
        result: 'ok',
        resultText: G('bms.result.saved'),
      })
    }
    l(Y())
    return S(Y())
  },
  async importLayout(n, r) {
    if (!K('floor-plan', 'edit')) throw q()
    if (!n || typeof n != 'object') throw new ApiError('INVALID_FILE', 'no positions in file', 400)
    z.clear()
    let i = 0
    let o = 0
    for (let [e, r] of Object.entries(n))
      if (a[e] && Array.isArray(r) && r.length === 2 && Number.isFinite(+r[0]) && Number.isFinite(+r[1])) {
        const n = te(+r[0], +r[1])
        const a = t(e)
        if (n[0] !== a.posM[0] || n[1] !== a.posM[1]) z.set(e, n)
        i++
      } else o++
    Q({
      action: G('bms.action.layout'),
      deviceId: '—',
      detail: '',
      before: '',
      after: `Imported ${i} positions from ${r}`,
      result: 'ok',
      resultText: G('bms.result.saved'),
    })
    l(Y())
    return S({
      layout: Y(),
      n: i,
      skipped: o,
    })
  },
  async saveEnergyConfig(t, n) {
    if (!K('consumption-group', 'edit')) throw q()
    const r = ke()
    const i =
      n === 'reset'
        ? {
            ...B(),
            tou: {
              ...r.tou,
            },
          }
        : $e(t)
    if (!i) throw new ApiError('INVALID_VALUE', 'invalid energy config', 400)
    for (let e of et(r, i, n)) Q(e)
    V.set('cfg', i)
    return S(structuredClone(i))
  },
})
const Qe = /^#[0-9a-f]{6}$/i
function $e(e) {
  if (!e || !Array.isArray(e.groups)) return null
  const t = {
    ...b,
  }
  for (let n of Object.keys(b)) {
    const r = +(e.tou?.[n] ?? b[n])
    if (!Number.isFinite(r) || r < 0 || r > 1000) return null
    t[n] = Math.round(r * 10000) / 10000
  }
  return {
    groups: e.groups.map((e, t) => ({
      id: String(e.id || `g-${t}`),
      name:
        String(e.name || 'New group')
          .trim()
          .slice(0, 60) || 'New group',
      color: Qe.test(e.color) ? e.color : x[t % x.length],
      meters: [...new Set((e.meters ?? []).filter((e) => ae.includes(e)))],
    })),
    tou: t,
  }
}
function et(e, t, n) {
  const r = []
  const i = {
    result: 'ok',
    resultText: G('bms.result.saved'),
    detail: '',
  }
  const a = (e, t, n, a) =>
    r.push({
      action: G(`bms.action.${e}`),
      deviceId: t,
      before: n,
      after: a,
      ...i,
    })
  if (n === 'reset') return (a('groupsReset', '—', `${e.groups.length} groups`, 'Defaults'), r)
  if (n?.startsWith('import:'))
    return (a('groupsImport', '—', '', `${t.groups.length} groups from ${n.slice(7)}`), r)
  const o = new Map(e.groups.map((e) => [e.id, e]))
  const s = new Map(t.groups.map((e) => [e.id, e]))
  for (let e of t.groups) o.has(e.id) || a('groupAdd', '—', '', e.name)
  for (let t of e.groups) s.has(t.id) || a('groupDelete', '—', t.name, '')
  for (let e of t.groups) {
    const t = o.get(e.id)
    if (t) {
      if (t.name !== e.name) a('groupRename', '—', t.name, e.name)
      for (let n of e.meters) t.meters.includes(n) || a('groupEdit', n, '—', `Added to ${e.name}`)
      for (let n of t.meters) e.meters.includes(n) || a('groupEdit', n, e.name, `Removed from ${e.name}`)
    }
  }
  for (let n of Object.keys(t.tou))
    e.tou[n] !== t.tou[n] && a('tou', '—', `${n} ${e.tou[n]}`, `${n} ${t.tou[n]}`)
  return r
}
const tt = {
  can: K,
  forbidden: q,
  txt: G,
  log: (e) => Q(e, Date.now()),
  controlBlock: (e) => {
    const t = Date.now()
    X(t)
    return He(e, t)
  },
  sendCommand: (e, t, n) => {
    const r = Date.now()
    X(r)
    return Je(e, t, n, r)
  },
  values: (e) => (X(Date.now()), H.devices[e]?.values ?? {}),
  alarmCount: (e, t, n) =>
    (X(Date.now()), H.alarms).filter(
      (r) => r.deviceId === e && Date.parse(r.startTs) >= t && Date.parse(r.startTs) < n,
    ).length,
}
export { E as t, Ze as mockBmsApi, tt as bmsMockShared }
