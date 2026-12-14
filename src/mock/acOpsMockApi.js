import { ApiError } from '../api/http.js'
import {
  F as r,
  L as a,
  M as u,
  N as o,
  P as n,
  R as s,
  V as d,
  _ as i,
  j as l,
  me as c,
  w as t,
} from '../lib/bms.js'
import { Il as f } from '../lib/energy.js'
import { fullName } from '../lib/format.js'
import { bmsMockShared as y, t as b } from './bmsMockApi.js'
import { E as p, _ as m, a as h, t as g, x as _ } from './mockDb.js'
const x = () => i.filter((e) => e.type === 'ac')
const S = () => Date.now()
function C(e = S()) {
  const t = n(e)
  const r = c(t - 38 * u + 9 * l + 720000)
  const i = o(e).y
  const a = x().map((e, t) => {
    const n = e.floorId === 'F1' ? 1 : 2
    const r = x()
      .filter((t) => t.floorId === e.floorId)
      .indexOf(e)
    return {
      id: e.id,
      name: e.name.replace('Daikin ', ''),
      no: t + 1,
      port: n,
      addr: `${n}-${String(r).padStart(2, '0')}`,
      rcLock: ['AC-208', 'AC-209', 'AC-210', 'AC-211', 'AC-212'].includes(e.id),
    }
  })
  return {
    zones: [
      {
        id: 'Z-01',
        name: 'Office 2F',
        acs: ['AC-201', 'AC-202', 'AC-203'],
        mode: 'cool',
        faultRule: 'any',
        staggerSec: 2,
        active: true,
      },
      {
        id: 'Z-02',
        name: 'QA Room',
        acs: ['AC-206', 'AC-207'],
        mode: 'cool',
        faultRule: 'any',
        staggerSec: 2,
        active: true,
      },
      {
        id: 'Z-03',
        name: 'Server Room',
        acs: ['AC-208'],
        mode: 'cool',
        faultRule: 'any',
        staggerSec: 2,
        active: true,
      },
      {
        id: 'Z-04',
        name: 'Laboratory – side A',
        acs: ['AC-209'],
        mode: 'cool',
        faultRule: 'any',
        staggerSec: 2,
        active: true,
      },
      {
        id: 'Z-05',
        name: 'Laboratory – side B',
        acs: ['AC-210'],
        mode: 'cool',
        faultRule: 'any',
        staggerSec: 2,
        active: true,
      },
      {
        id: 'Z-06',
        name: 'Precision Room 1',
        acs: ['AC-211'],
        mode: 'cool',
        faultRule: 'any',
        staggerSec: 2,
        active: true,
      },
      {
        id: 'Z-07',
        name: 'Precision Room 2',
        acs: ['AC-212'],
        mode: 'cool',
        faultRule: 'any',
        staggerSec: 2,
        active: true,
      },
      {
        id: 'Z-08',
        name: 'Reception / Canteen 1F',
        acs: ['AC-101', 'AC-102', 'AC-105', 'AC-106'],
        mode: 'cool',
        faultRule: 'majority',
        staggerSec: 3,
        active: true,
      },
    ],
    schedules: [
      {
        id: 'SC-01',
        name: 'Office weekday',
        targets: ['Z-01', 'Z-02'],
        days: 'mon-fri',
        on: '07:30',
        off: '18:00',
        mode: 'cool',
        active: true,
        updatedAt: r,
      },
      {
        id: 'SC-02',
        name: 'Reception & canteen',
        targets: ['Z-08'],
        days: 'mon-sat',
        on: '07:30',
        off: '17:30',
        mode: 'cool',
        active: true,
        updatedAt: r,
      },
      {
        id: 'SC-03',
        name: 'Server room 24 h',
        targets: ['Z-03'],
        days: 'every',
        on: '00:00',
        off: '23:59',
        mode: 'cool',
        active: true,
        updatedAt: r,
      },
      {
        id: 'SC-04',
        name: 'Laboratory rotation',
        targets: ['RS-01'],
        days: 'every',
        on: '00:00',
        off: '23:59',
        mode: 'cool',
        active: true,
        updatedAt: r,
      },
      {
        id: 'SC-05',
        name: 'Precision rooms',
        targets: ['RS-02'],
        days: 'every',
        on: '00:00',
        off: '23:59',
        mode: 'cool',
        active: true,
        updatedAt: r,
      },
      {
        id: 'SC-06',
        name: 'QA room Saturday',
        targets: ['Z-02'],
        days: 'sat',
        on: '08:00',
        off: '12:00',
        mode: 'cool',
        active: false,
        updatedAt: r,
      },
    ],
    holidays: [
      {
        date: `${i}-12-05`,
        name: "Father's Day",
        action: 'all-off',
        updatedAt: r,
      },
      {
        date: `${i}-12-10`,
        name: 'Constitution Day',
        action: 'all-off',
        updatedAt: r,
      },
      {
        date: `${i}-12-31`,
        name: "New Year's Eve",
        action: 'sunday',
        updatedAt: r,
      },
      {
        date: `${i + 1}-01-01`,
        name: "New Year's Day",
        action: 'all-off',
        updatedAt: r,
      },
      {
        date: `${i + 1}-01-02`,
        name: 'Company holiday',
        action: 'sunday',
        updatedAt: r,
      },
    ],
    rotations: [
      {
        id: 'RS-01',
        room: 'Laboratory 2F',
        zones: ['Z-04', 'Z-05'],
        run: 1,
        pos: 0,
        period: 'weekly',
        changeOver: 'Mon 08:00',
        overlapMin: 5,
        assistDt: 2,
        delayMin: 10,
        active: true,
      },
      {
        id: 'RS-02',
        room: 'Precision rooms 2F',
        zones: ['Z-06', 'Z-07'],
        run: 1,
        pos: 1,
        period: 'weekly',
        changeOver: 'Mon 08:00',
        overlapMin: 5,
        assistDt: 2,
        delayMin: 10,
        active: true,
      },
    ],
    groups: a,
    lastCmd: {
      'Z-01': 'Start 07:30 Completed',
      'Z-02': 'Start 07:30 Completed',
      'Z-04': 'Change-over Mon 08:00 Completed',
      'Z-05': 'Change-over Mon 08:00 Completed',
      'Z-06': 'Change-over Mon 08:00 Completed',
      'Z-07': 'Change-over Mon 08:00 Completed',
      'Z-08': 'Start 07:30 Partial (3/4)',
    },
    mail: {
      smtp: '',
      from: 'pegasus-ems@jcu.example',
      levels: {
        critical: [
          'A0000000-0000-0000-0000-000000000002',
          'A0000000-0000-0000-0000-000000000003',
          'A0000000-0000-0000-0000-000000000005',
        ],
        high: [
          'A0000000-0000-0000-0000-000000000002',
          'A0000000-0000-0000-0000-000000000003',
          'A0000000-0000-0000-0000-000000000005',
        ],
        medium: ['A0000000-0000-0000-0000-000000000002'],
        low: [],
      },
    },
  }
}
let w = C()
const T = () =>
  f(w.holidays.filter((e) => e.action === 'all-off' || e.action === 'sunday').map((e) => e.date))
T()
_(
  'acops',
  () => w,
  (e) => {
    if (e && typeof e == 'object' && Array.isArray(e.zones)) w = e
    T()
  },
  () => {
    w = C()
    T()
  },
)
const E = (t, n) => new ApiError('VALIDATION', t, 422, n)
const D = () => new ApiError('NOT_FOUND', 'not found', 404)
function O(e, t) {
  if (!y.can(e, t)) throw y.forbidden()
}
const k = (e) => w.zones.find((t) => t.id === e)
const A = (e) => {
  const t = /^(\d{1,2}):(\d{2})$/.exec(e ?? '')
  return t && +t[1] < 24 && +t[2] < 60 ? t[1] * 60 + +t[2] : null
}
const j = (e) => {
  const t = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e ?? '')
  if (!t) return false
  const n = new Date(Date.UTC(+t[1], t[2] - 1, +t[3]))
  return n.getUTCDate() === +t[3] && n.getUTCMonth() === t[2] - 1
}
const M = (e, t) => {
  const n = Math.max(0, ...t.map((e) => +(e.split('-')[1] ?? 0)).filter(Number.isFinite)) + 1
  return `${e}-${String(n).padStart(2, '0')}`
}
const N = (e, t, n, r, i) =>
  y.log({
    action: y.txt(e),
    deviceId: t,
    detail: n,
    before: r,
    after: i,
    result: 'ok',
    resultText: y.txt('bms.result.saved'),
  })
const P = (e, t = e.pos) => e.zones.filter((n, r) => (r - t + e.zones.length * 4) % e.zones.length < e.run)
function F(e, t, n) {
  if ((O('ac-zone', 'edit'), 'setpoint' in t)) throw E('Set temperature is not changed by zone commands')
  const r = []
  const i = o(S())
  const a = `${String(i.h).padStart(2, '0')}:${String(i.mi).padStart(2, '0')}`
  e.forEach((e, i) => {
    const o = k(e)
    if (!o || !o.active) return
    const s = o.acs.filter((e) => !y.controlBlock(e))
    s.forEach((n, r) =>
      setTimeout(
        () => !y.controlBlock(n) && y.sendCommand(n, t, `zone:${e}`),
        (i * o.acs.length + r) * o.staggerSec * 250,
      ),
    )
    w.lastCmd[e] = `${n} ${a} ${s.length === o.acs.length ? 'Sent' : `Partial (${s.length}/${o.acs.length})`}`
    y.log({
      action: y.txt('bms.action.zoneCmd'),
      deviceId: e,
      detail: n,
      before: '—',
      after: n,
      result: s.length ? 'ok' : 'failed',
      resultText: y.txt('acops.sentN', {
        n: s.length,
        total: o.acs.length,
      }),
    })
    r.push({
      id: e,
      sent: s.length,
      total: o.acs.length,
    })
  })
  return {
    zones: r,
  }
}
function I(e) {
  if (!e.name?.trim())
    throw E('Name is required', {
      name: 'required',
    })
  const t = [...new Set((e.targets ?? []).map((e) => e.trim().toUpperCase()).filter(Boolean))]
  if (!t.length)
    throw E('At least one zone, rotation set or A/C group is required', {
      targets: 'required',
    })
  const n = t.find((e) => !k(e) && !w.rotations.some((t) => t.id === e) && !w.groups.some((t) => t.id === e))
  if (n)
    throw E(`${n} not found`, {
      targets: 'notFound',
    })
  const r = A(e.on)
  const i = A(e.off)
  if (r == null)
    throw E('Invalid time (HH:MM)', {
      on: 'time',
    })
  if (i == null)
    throw E('Invalid time (HH:MM)', {
      off: 'time',
    })
  if (i <= r)
    throw E('OFF time must be after ON time', {
      off: 'afterOn',
    })
  const a = w.schedules.find((n) => n.active && n.id !== e.id && n.targets.some((e) => t.includes(e)))
  if (a)
    throw E(`${a.name} already uses this target — one target can be in only one active schedule`, {
      targets: 'duplicate',
    })
  return t
}
const L = {
  'mon-fri': (e) => e >= 1 && e <= 5,
  'mon-sat': (e) => e >= 1 && e <= 6,
  every: () => true,
  sat: (e) => e === 6,
  sun: (e) => e === 0,
}
function R(e, t, r) {
  const i = o(t)
  const a = d(t)
  const s = w.holidays.find((e) => e.date === a)
  const c = s ? 0 : i.dow
  const l = i.h * 60 + 30
  const f = w.rotations.find((t) => t.active && t.zones.some((t) => k(t)?.acs.includes(e)))
  const p = w.zones.find((t) => t.active && t.acs.includes(e))
  const m = w.schedules.filter(
    (t) =>
      t.active &&
      (t.targets.includes(e) || (p && t.targets.includes(p.id)) || (f && t.targets.includes(f.id))),
  )
  if (m.length) {
    if (
      (s?.action === 'all-off' && !m.some((e) => e.days === 'every')) ||
      !m.some((e) => L[e.days](c) && l >= A(e.on) && l < A(e.off))
    )
      return false
    if (!f || !p) return true
    const e = f.period === 'weekly' ? 7 * u : u
    const i = Math.floor((n(r.nowT) - n(t)) / e)
    return P(f, f.pos - i).includes(p.id)
  }
  if (s || c === 0 || c === 6) return false
  const h = b(`${e}:${a}`)
  return (i.h === 10 && h > 0.35) || (i.h === 14 && h > 0.5) || (i.h === 15 && h > 0.7)
}
function z(e, n) {
  const r = t[e]?.sim?.kw ?? 3
  const i = o(n).h
  const a =
    0.5 +
    0.18 * Math.max(0, Math.sin(((i - 8) / 12) * Math.PI)) +
    (b(`${e}:${Math.floor(n / l)}`) - 0.5) * 0.12
  return r * Math.min(0.95, Math.max(0.3, a))
}
function B(e, t) {
  const i = S()
  const c = {
    nowT: i,
  }
  const d = x().filter((e) => !t || e.floorId === t)
  const f = (e) => {
    const t = w.rotations.find((t) => t.active && t.zones.some((t) => k(t)?.acs.includes(e)))
    if (t)
      return {
        id: t.id,
        name: `${t.room} (${t.id})`,
      }
    const n = w.zones.find((t) => t.active && t.acs.includes(e))
    return n
      ? {
          id: n.id,
          name: `${n.name} (${n.id})`,
        }
      : {
          id: 'other',
          name: 'Other A/C (no zone)',
        }
  }
  const p = new Map()
  d.forEach((e) => {
    const t = f(e.id)
    p.set(t.id, t.name)
  })
  const m = [...p.keys()].sort((e, t) => (e === 'other' ? 1 : t === 'other' ? -1 : e.localeCompare(t)))
  let h = []
  let g = []
  let _ = []
  const v = n(i)
  if (e === 'day')
    ((h = Array.from(
      {
        length: 24,
      },
      (e, t) => v + t * l,
    )),
      (g = h.map((e) => e + l)),
      (_ = h.map((e, t) => String(t).padStart(2, '0'))))
  else if (e === 'month') {
    const e = r(i)
    h = Array.from(
      {
        length: s(i),
      },
      (t, n) => e + n * u,
    )
    g = h.map((e) => e + u)
    _ = h.map((e, t) => String(t + 1))
  } else {
    const e = a(r(i), -(o(i).m - 1))
    h = Array.from(
      {
        length: 12,
      },
      (t, n) => a(e, n),
    )
    g = h.map((t, n) => a(e, n + 1))
    _ = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  }
  const C = m.map((e) => ({
    id: e,
    name: p.get(e),
    values: h.map((e) => (e > i ? null : 0)),
  }))
  const T = d.map((e) => ({
    id: e.id,
    name: w.groups.find((t) => t.id === e.id)?.name ?? e.name,
    floorId: e.floorId,
    kwh: 0,
    runH: 0,
    compH: 0,
  }))
  const E = (e) => 0.62 + b(`${e}:duty`) * 0.22
  h.forEach((e, t) => {
    if (!(e > i))
      for (let n = e; n < Math.min(g[t], i); n += l)
        d.forEach((e, r) => {
          if (!R(e.id, n, c)) return
          const a = Math.min(1, (i - n) / l)
          const o = z(e.id, n) * a
          C.find((t) => t.id === f(e.id).id).values[t] += o
          T[r].kwh += o
          T[r].runH += a
          T[r].compH += a * E(e.id)
        })
  })
  C.forEach((e) => (e.values = e.values.map((e) => (e == null ? null : Math.round(e * 10) / 10))))
  const D = h[0]
  return {
    period: e,
    cats: _,
    series: C,
    rows: T.map((e) => ({
      ...e,
      kwh: Math.round(e.kwh * 10) / 10,
      runH: Math.round(e.runH * 10) / 10,
      compH: Math.round(e.compH * 10) / 10,
      alarms: y.alarmCount(e.id, D, i),
    })),
  }
}
const mockAcOpsApi = p({
  async state() {
    const e = h
      .filter((e) => e.isActive)
      .map((e) => ({
        id: e.userId,
        name: fullName(e),
        role: g.find((t) => t.positionCode === e.positionCode)?.positionName ?? '',
      }))
    return m({
      ...w,
      recipients: e,
    })
  },
  async saveZone(e, t) {
    if ((O('ac-zone-setting', t ? 'edit' : 'create'), !e.name?.trim()))
      throw E('Zone name is required', {
        name: 'required',
      })
    const n = [...new Set((e.acs ?? []).map((e) => e.trim().toUpperCase()).filter(Boolean))]
    if (!n.length)
      throw E('A zone needs at least one A/C group', {
        acs: 'required',
      })
    const r = n.find((e) => !w.groups.some((t) => t.id === e))
    if (r)
      throw E(`A/C group ${r} not found`, {
        acs: 'notFound',
      })
    const i = w.zones.find((e) => e.active && e.id !== t && e.acs.some((e) => n.includes(e)))
    if (i)
      throw E(`A/C group already in zone ${i.id} — one group can be in only one zone`, {
        acs: 'duplicate',
      })
    const a = Math.round(+e.staggerSec)
    if (!(a >= 0 && a <= 60))
      throw E('Stagger must be 0–60 s', {
        staggerSec: 'range',
      })
    const o = {
      ...e,
      name: e.name.trim(),
      acs: n,
      staggerSec: a,
      id:
        t ??
        M(
          'Z',
          w.zones.map((e) => e.id),
        ),
      active: t ? (k(t)?.active ?? true) : true,
    }
    if (t) {
      w.zones = w.zones.map((e) => (e.id === t ? o : e))
    } else w.zones.push(o)
    N(t ? 'bms.action.masterEdit' : 'bms.action.masterAdd', o.id, 'Zone setting', t ?? '—', o.name)
    return m(o)
  },
  async toggleZone(e) {
    O('ac-zone-setting', 'edit')
    const t = k(e)
    if (!t) throw D()
    if (
      t.active &&
      (w.schedules.some((t) => t.active && t.targets.includes(e)) ||
        w.rotations.some((t) => t.active && t.zones.includes(e)))
    )
      throw E('This zone is used by a schedule or rotation set — it cannot be deactivated', {
        id: 'inUse',
      })
    t.active = !t.active
    N(
      t.active ? 'bms.action.activate' : 'bms.action.deactivate',
      e,
      'Zone setting',
      t.active ? 'Inactive' : 'Active',
      t.active ? 'Active' : 'Inactive',
    )
    return m(t)
  },
  async zoneCommand(e, t, n) {
    return m(F(e, t, n))
  },
  async saveSchedule(e) {
    O('ac-schedule', e.id ? 'edit' : 'create')
    const t = I(e)
    const n = e.id ? w.schedules.find((t) => t.id === e.id) : void 0
    if (e.id && !n) throw D()
    const r = {
      id:
        e.id ??
        M(
          'SC',
          w.schedules.map((e) => e.id),
        ),
      name: e.name.trim(),
      targets: t,
      days: e.days,
      on: e.on,
      off: e.off,
      mode: e.mode,
      active: n?.active ?? true,
      updatedAt: c(S()),
    }
    if (n) {
      Object.assign(n, r)
    } else w.schedules.push(r)
    N(
      n ? 'bms.action.masterEdit' : 'bms.action.masterAdd',
      r.id,
      'A/C schedule',
      n ? `${n.on}–${n.off}` : '—',
      `${r.name} ${r.on}–${r.off}`,
    )
    return m(r)
  },
  async toggleSchedule(e) {
    O('ac-schedule', 'edit')
    const t = w.schedules.find((t) => t.id === e)
    if (!t) throw D()
    if (!t.active) {
      const n = w.schedules.find(
        (n) => n.active && n.id !== e && n.targets.some((e) => t.targets.includes(e)),
      )
      if (n)
        throw E(`${n.name} already uses this target — one target can be in only one active schedule`, {
          targets: 'duplicate',
        })
    }
    t.active = !t.active
    t.updatedAt = c(S())
    N(
      t.active ? 'bms.action.activate' : 'bms.action.deactivate',
      e,
      'A/C schedule',
      t.active ? 'Inactive' : 'Active',
      t.active ? 'Active' : 'Inactive',
    )
    return m(t)
  },
  async saveHoliday(e, t) {
    if ((O('ac-holiday', t ? 'edit' : 'create'), !j(e.date)))
      throw E('Invalid date', {
        date: 'date',
      })
    if (!e.name?.trim())
      throw E('Holiday name is required', {
        name: 'required',
      })
    if (w.holidays.some((n) => n.date === e.date && n.date !== t))
      throw E('There is already a holiday on this date (one per day)', {
        date: 'duplicate',
      })
    const n = {
      date: e.date,
      name: e.name.trim(),
      action: e.action === 'sunday' ? 'sunday' : 'all-off',
      updatedAt: c(S()),
    }
    w.holidays = w.holidays
      .filter((e) => e.date !== t)
      .concat(n)
      .sort((e, t) => e.date.localeCompare(t.date))
    T()
    N(t ? 'bms.action.masterEdit' : 'bms.action.masterAdd', n.date, 'Holiday calendar', t ?? '—', n.name)
    return m(n)
  },
  async deleteHoliday(e) {
    O('ac-holiday', 'delete')
    const t = w.holidays.find((t) => t.date === e)
    if (!t) throw D()
    w.holidays = w.holidays.filter((t) => t.date !== e)
    T()
    N('bms.action.holidayDelete', e, 'Holiday calendar', t.name, '—')
    return m(void 0)
  },
  async importHolidays(e) {
    O('ac-holiday', 'create')
    let t = 0
    for (let n of e) {
      if (!j(n.date) || !n.name?.trim()) continue
      const e = {
        date: n.date,
        name: n.name.trim(),
        action: n.action === 'sunday' ? 'sunday' : 'all-off',
        updatedAt: c(S()),
      }
      w.holidays = w.holidays.filter((e) => e.date !== n.date).concat(e)
      t++
    }
    w.holidays.sort((e, t) => e.date.localeCompare(t.date))
    T()
    N('bms.action.holidayImport', '—', 'Holiday calendar', '—', String(t))
    return m({
      n: t,
    })
  },
  async saveRotation(e, t) {
    if ((O('ac-rotation', t ? 'edit' : 'create'), !e.room?.trim()))
      throw E('Room is required', {
        room: 'required',
      })
    const n = [...new Set((e.zones ?? []).map((e) => e.trim().toUpperCase()).filter(Boolean))]
    if (n.length < 2)
      throw E('A rotation set needs at least 2 zones', {
        zones: 'min',
      })
    const r = n.find((e) => !k(e))
    if (r)
      throw E(`Zone ${r} not found`, {
        zones: 'notFound',
      })
    if (!(+e.run >= 1 && +e.run < n.length))
      throw E('Run count must be less than the number of zones', {
        run: 'range',
      })
    const i = w.rotations.find((e) => e.active && e.id !== t && e.zones.some((e) => n.includes(e)))
    if (i)
      throw E(`Zone already in rotation set ${i.id} — one zone can be in only one set`, {
        zones: 'duplicate',
      })
    if (
      !(e.period === 'weekly'
        ? /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) \d{2}:\d{2}$/.test(e.changeOver)
        : /^\d{2}:\d{2}$/.test(e.changeOver))
    )
      throw E(
        e.period === 'weekly'
          ? 'Change-over must look like "Mon 08:00"'
          : 'Change-over must look like "08:00"',
        {
          changeOver: 'format',
        },
      )
    for (let [t, n, r] of [
      ['overlapMin', 0, 60],
      ['assistDt', 0.5, 10],
      ['delayMin', 1, 120],
    ])
      if (!(+e[t] >= n && +e[t] <= r))
        throw E(`${t} must be ${n}–${r}`, {
          [t]: 'range',
        })
    const a = t ? w.rotations.find((e) => e.id === t) : void 0
    if (t && !a) throw D()
    const o = {
      ...e,
      id:
        a?.id ??
        M(
          'RS',
          w.rotations.map((e) => e.id),
        ),
      room: e.room.trim(),
      zones: n,
      run: +e.run,
      overlapMin: +e.overlapMin,
      assistDt: +e.assistDt,
      delayMin: +e.delayMin,
      pos: a ? a.pos % n.length : 0,
      active: a?.active ?? true,
    }
    if (a) {
      Object.assign(a, o)
    } else w.rotations.push(o)
    N(
      a ? 'bms.action.masterEdit' : 'bms.action.masterAdd',
      o.id,
      'Rotation setting',
      a ? a.room : '—',
      o.room,
    )
    return m(o)
  },
  async toggleRotation(e) {
    O('ac-rotation', 'edit')
    const t = w.rotations.find((t) => t.id === e)
    if (!t) throw D()
    t.active = !t.active
    N(
      t.active ? 'bms.action.activate' : 'bms.action.deactivate',
      e,
      'Rotation setting',
      t.active ? 'Inactive' : 'Active',
      t.active ? 'Active' : 'Inactive',
    )
    return m(t)
  },
  async changeOver(e) {
    O('ac-rotation', 'edit')
    const t = w.rotations.find((t) => t.id === e)
    if (!t) throw D()
    if (!t.active) throw E('Rotation set is inactive')
    const n = P(t)
    t.pos = (t.pos + 1) % t.zones.length
    const r = P(t)
    const i = (e) => e.flatMap((e) => k(e)?.acs ?? []).filter((e) => !y.controlBlock(e))
    i(r.filter((e) => !n.includes(e))).forEach((t) =>
      y.sendCommand(
        t,
        {
          power: true,
        },
        `rotation:${e}`,
      ),
    )
    setTimeout(
      () =>
        i(n.filter((e) => !r.includes(e))).forEach(
          (t) =>
            !y.controlBlock(t) &&
            y.sendCommand(
              t,
              {
                power: false,
              },
              `rotation:${e}`,
            ),
        ),
      1500,
    )
    const a = o(S())
    const s = `${String(a.h).padStart(2, '0')}:${String(a.mi).padStart(2, '0')}`
    n.concat(r).forEach((e) => (w.lastCmd[e] = `Change-over ${s} Sent`))
    y.log({
      action: y.txt('bms.action.changeOver'),
      deviceId: e,
      detail: t.room,
      before: n.join(', '),
      after: r.join(', '),
      result: 'ok',
      resultText: y.txt('bms.result.pending'),
    })
    return m({
      before: n,
      after: r,
    })
  },
  async saveGroup(e, t) {
    O('ac-group', t ? 'edit' : 'create')
    const n = e.id?.trim().toUpperCase()
    if (!n || !e.name?.trim())
      throw E('Group code and name are required', {
        [n ? 'name' : 'id']: 'required',
      })
    if (!(+e.no >= 1 && +e.no <= 256))
      throw E('Group no. must be 1–256', {
        no: 'range',
      })
    if (w.groups.some((n) => n.id !== t && +n.no == +e.no))
      throw E('Group no. already used', {
        no: 'duplicate',
      })
    if (!/^[1-4]-(0\d|1[0-5])$/.test(e.addr ?? ''))
      throw E('Group address must be 1-00 … 4-15', {
        addr: 'format',
      })
    if (w.groups.some((n) => n.id !== t && n.addr === e.addr))
      throw E('Group address already used', {
        addr: 'duplicate',
      })
    if (!t && w.groups.some((e) => e.id === n))
      throw E('Group code already used', {
        id: 'duplicate',
      })
    const r = {
      id: t ?? n,
      name: e.name.trim(),
      no: +e.no,
      port: +e.port,
      addr: e.addr,
      rcLock: !!e.rcLock,
    }
    if (t) {
      w.groups = w.groups.map((e) => (e.id === t ? r : e))
    } else w.groups.push(r)
    N(
      t ? 'bms.action.masterEdit' : 'bms.action.masterAdd',
      r.id,
      'A/C group master',
      t ? `${t}` : '—',
      `${r.name} · ${String(r.no).padStart(3, '0')} · ${r.addr}`,
    )
    return m(r)
  },
  async energyReport(e, t) {
    return m(B(e, t))
  },
  async saveMail(e) {
    if ((O('monitoring-setting', 'edit'), e.from && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e.from)))
      throw E('Invalid sender e-mail', {
        from: 'email',
      })
    const t = w.mail
    w.mail = {
      smtp: e.smtp.trim(),
      from: e.from.trim(),
      levels: {
        critical: [...e.levels.critical],
        high: [...e.levels.high],
        medium: [...e.levels.medium],
        low: [...e.levels.low],
      },
    }
    N('bms.action.mailEdit', '—', 'Alarm e-mail', `${t.smtp || '—'}`, `${w.mail.smtp || '—'}`)
    return m(w.mail)
  },
})
export { mockAcOpsApi }
