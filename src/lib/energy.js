import {
  F as Gt,
  H as an,
  N as cn,
  P as Wt,
  S as xn,
  U as Xt,
  V as yn,
  W as vn,
  _ as en,
  j as mn,
  w as Ht,
} from './bms.js'
const wl = (e) =>
  e.map((e) => ({
    t: Date.parse(e.t),
    v: e.v,
    serial: e.serial,
  }))
function Tl(e) {
  const t = []
  const n = e.length
  if (n < 2) return t
  const r = []
  for (let t = 0; t < n; t++) e[t].v != null && r.push(t)
  const i = Array(n - 1).fill(null)
  const a = Array(n - 1).fill(null)
  const o = Array(n - 1).fill(null)
  for (let t = 0; t < r.length - 1; t++) {
    const n = r[t]
    const s = r[t + 1]
    const c = e[n]
    const l = e[s]
    const u = s - n
    if (c.serial !== l.serial || l.v < c.v) {
      const e = l.v / u
      for (let t = n; t < s; t++)
        ((i[t] = 'reset'),
          (a[t] = e),
          (o[t] =
            c.serial === l.serial
              ? {
                  key: 'meterReset',
                }
              : {
                  key: 'meterReplaced',
                  params: {
                    from: c.serial,
                    to: l.serial,
                  },
                }))
    } else if (u === 1) ((i[n] = 'measured'), (a[n] = l.v - c.v))
    else {
      const e = (l.v - c.v) / u
      for (let t = n; t < s; t++)
        ((i[t] = 'estimated'),
          (a[t] = e),
          (o[t] = {
            key: 'gapSpread',
            params: {
              n: u - 1,
            },
          }))
    }
  }
  for (let r = 0; r < n - 1; r++)
    t.push({
      start: e[r].t,
      end: e[r + 1].t,
      kwh: i[r] ? a[r] : null,
      kind: i[r] ?? 'missing',
      note:
        o[r] ??
        (i[r]
          ? null
          : {
              key: 'noReading',
            }),
    })
  return t
}
function El(e, t, n) {
  const r = {
    kwh: 0,
    measuredH: 0,
    estimatedH: 0,
    resetH: 0,
    missingH: 0,
    totalH: 0,
  }
  for (let i of e) {
    if (i.start < t || i.start >= n) continue
    const e = (i.end - i.start) / mn
    r.totalH += e
    if (i.kind === 'missing') {
      r.missingH += e
    } else {
      r.kwh += i.kwh ?? 0
      if (i.kind === 'measured') {
        r.measuredH += e
      } else i.kind === 'estimated' ? (r.estimatedH += e) : (r.resetH += e)
    }
  }
  return {
    ...r,
    completeness: r.totalH ? r.measuredH / r.totalH : 1,
    hasEstimate: r.estimatedH + r.resetH > 0,
    hasMissing: r.missingH > 0,
  }
}
const Dl = en.filter((e) => e.type === 'pm').map((e) => e.id)
const Ol = Dl.filter((e) => e !== xn)
const kl = [
  '#0071C2',
  '#2A9D8F',
  '#E8772E',
  '#7C3AED',
  '#C9A227',
  '#DB2777',
  '#0EA5E9',
  '#64748B',
  '#16A34A',
  '#B45309',
]
const Al = '#94A3B8'
const jl = '#CBD5E1'
function Ml(e) {
  const t = {}
  e.groups.forEach((e) => e.meters.forEach((e) => (t[e] = (t[e] ?? 0) + 1)))
  return {
    duplicates: Ol.filter((e) => (t[e] ?? 0) > 1),
    unassigned: Ol.filter((e) => !t[e]),
    groupsOf: (t) => e.groups.filter((e) => e.meters.includes(t)),
  }
}
const Nl = {
  on: 4.1839,
  off: 2.6037,
  ft: 0.3972,
  demand: 132.93,
  ef: 0.4999,
}
const Pl = new Set(
  '2025-01-01.2025-02-12.2025-04-07.2025-04-14.2025-04-15.2025-04-16.2025-05-01.2025-05-05.2025-05-12.2025-06-03.2025-07-10.2025-07-28.2025-08-12.2025-10-13.2025-10-23.2025-12-05.2025-12-10.2025-12-31.2026-01-01.2026-03-03.2026-04-06.2026-04-13.2026-04-14.2026-04-15.2026-05-01.2026-05-04.2026-06-01.2026-06-03.2026-07-28.2026-07-29.2026-08-12.2026-10-13.2026-10-23.2026-12-07.2026-12-10.2026-12-31'.split(
    '.',
  ),
)
const Fl = new Set()
function Il(e) {
  Fl.clear()
  e.forEach((e) => Fl.add(e))
}
function Ll(e) {
  const t = yn(e)
  if (Pl.has(t) || Fl.has(t)) return 'holiday'
  const n = cn(e).dow
  return n === 0 || n === 6 ? 'weekend' : 'work'
}
function Rl(e) {
  const t = cn(e).h
  return t >= 9 && t < 22 && Ll(e) === 'work'
}
const zl = (e, t, n) => t * e.on + n * e.off + (t + n) * e.ft
const Bl = {
  measured: 0,
  estimated: 1,
  reset: 2,
  missing: 3,
}
function Vl(e, t) {
  const n = new Float64Array(e.length)
  const r = new Uint8Array(e.length)
  e.forEach((e, t) => {
    n[t] = e.kwh == null ? NaN : e.kwh
    r[t] = Bl[e.kind]
  })
  return {
    base: e.length ? e[0].start : t,
    kwh: n,
    kind: r,
  }
}
function Hl(e, t) {
  if (t && t !== 'all') {
    const n = e.groups.find((e) => e.id === t)
    return n
      ? n.meters.map((e, t) => ({
          id: e,
          name: `${e} · ${Ht[e]?.meter?.scope ?? ''}`,
          color: kl[t % kl.length],
          ids: [e],
        }))
      : Hl(e, 'all')
  }
  const n = Ml(e)
  const r = e.groups.map((e) => ({
    id: e.id,
    name: e.name,
    color: e.color,
    ids: e.meters,
  }))
  if (n.unassigned.length)
    r.push({
      id: '_un',
      name: '',
      nameKey: 'energyText.ungrouped',
      color: Al,
      ids: n.unassigned,
    })
  r.push({
    id: '_rest',
    name: '',
    nameKey: 'energyText.unmetered',
    color: jl,
    ids: [],
    virtual: true,
  })
  return r
}
function Ul(e, t) {
  return t === 'day' ? Wt(e) : t === 'month' ? Gt(e) : e
}
function Wl(e, t, n) {
  if (t === 'hour')
    return {
      label: cn(e).h === 0 ? an(e) : vn(e),
      title: `${yn(e)} ${vn(e)}–${vn(e + mn)}`,
      dayNote: '',
    }
  if (t === 'day') {
    const t = Ll(e)
    return {
      label: an(e),
      title: yn(e),
      dayNote: t === 'work' ? '' : t,
    }
  }
  return {
    label: Xt(e, n),
    title: Xt(e, n),
    dayNote: '',
  }
}
function Gl(e, t, n, r, i) {
  const a = e.get(xn)
  if (!a) return null
  const o = a.base
  const s = a.base + a.kwh.length * mn
  const c = Math.max(r.from, o)
  const l = Math.min(r.to, s)
  const u = Hl(n, r.scope)
  const d = (e) => (r.hFrom <= r.hTo ? e >= r.hFrom && e < r.hTo : e >= r.hFrom || e < r.hTo)
  const f = (e) => r.dayType === 'all' || (r.dayType === 'work' ? Ll(e) === 'work' : Ll(e) !== 'work')
  const p = new Map()
  const m = {
    kwh: 0,
    on: 0,
    off: 0,
    est: 0,
    hours: 0,
    peakKw: 0,
    peakAt: null,
    solar: 0,
    mainKwh: 0,
  }
  const h = Object.fromEntries(
    u.map((e) => [
      e.id,
      {
        kwh: 0,
        on: 0,
        off: 0,
      },
    ]),
  )
  const g = new Map()
  const _ = (t, n) => {
    const r = e.get(t)
    if (!r)
      return {
        v: 0,
        k: 3,
      }
    const i = n + Math.round((a.base - r.base) / mn)
    const o = r.kwh[i]
    return {
      v: o == null || Number.isNaN(o) ? 0 : o,
      k: r.kind[i] ?? 3,
    }
  }
  const v = !r.scope || r.scope === 'all'
  for (let e = Math.max(c, a.base); e < l; e += mn) {
    const n = Math.round((e - a.base) / mn)
    if (n < 0 || n >= a.kwh.length) continue
    const o = cn(e)
    if (!d(o.h) || !f(e)) continue
    const s = Rl(e)
    const c = a.kwh[n]
    const l = Number.isNaN(c) ? 0 : c
    const y = a.kind[n] !== 0
    const b = Ul(e, r.gran)
    let x = p.get(b)
    if (!x) {
      x = {
        t: b,
        ...Wl(b, r.gran, i),
        v: {},
        on: 0,
        off: 0,
        est: false,
        band: r.gran === 'hour' && s,
        main: 0,
      }
      u.forEach(
        (e) =>
          (x.v[e.id] = {
            on: 0,
            off: 0,
          }),
      )
      p.set(b, x)
    }
    const S = s ? 'on' : 'off'
    let C = 0
    for (let e of u) {
      if (e.virtual) continue
      let t = 0
      for (let r of e.ids) {
        const e = _(r, n)
        t += e.v
        if (e.k !== 0) x.est = true
      }
      x.v[e.id][S] += t
      h[e.id][S] += t
      h[e.id].kwh += t
      C += t
    }
    if (v) {
      let e = 0
      for (let t of Ol) e += _(t, n).v
      const t = Math.max(0, l - e)
      const r = u.find((e) => e.virtual)
      if (r) {
        x.v[r.id][S] += t
        h[r.id][S] += t
        h[r.id].kwh += t
      }
      C = l
    }
    if (
      (y && (x.est = true),
      (x[S] += C),
      (x.main += C),
      (m.kwh += C),
      (m[S] += C),
      m.hours++,
      x.est && m.est++,
      (m.mainKwh += l),
      s && C > m.peakKw && ((m.peakKw = C), (m.peakAt = e)),
      t)
    ) {
      const n = t.v[Math.round((e - t.base) / mn)]
      if (n != null) m.solar += n
    }
    const w = Wt(e)
    let T = g.get(w)
    if (!T) {
      T = Array(24).fill(null)
      g.set(w, T)
    }
    T[o.h] = (T[o.h] ?? 0) + C
  }
  const y = n.tou
  return {
    from: c,
    to: l,
    defs: u,
    buckets: [...p.values()].sort((e, t) => e.t - t.t),
    totals: m,
    groups: h,
    heat: [...g.entries()].sort((e, t) => e[0] - t[0]),
    cost: (e, t) => zl(y, e, t),
    co2: (e) => e * y.ef,
    tou: y,
  }
}
export { Dl, El, Gl, Il, Ll, Ml, Nl, Ol, Rl, Tl, Vl, kl, wl, zl }
