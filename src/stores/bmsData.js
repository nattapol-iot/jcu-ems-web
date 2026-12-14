import { shallowReactive, shallowRef } from 'vue'
import { defineStore } from 'pinia'
import {
  F as Gt,
  I as Kt,
  M as gn,
  P as Wt,
  V as yn,
  W as vn,
  j as mn,
  me as dn,
  ue as ln,
  z as bn,
} from '../lib/bms.js'
import { Dl, El, Rl, Tl, Vl, wl, zl } from '../lib/energy.js'
import { bmsApi, useBmsStore } from './bms.js'
const Kl = 400
const useBmsDataStore = defineStore('bmsData', () => {
  const e = useBmsStore()
  const t = shallowReactive(new Map())
  const n = () => e.snapshot?.scenarioAt ?? ''
  function r(e, n) {
    const r = t.get(e)
    return r
      ? r.data
      : (t.set(e, {
          data: null,
        }),
        n()
          .then((n) =>
            t.set(e, {
              data: n,
            }),
          )
          .catch(() =>
            t.set(e, {
              data: [],
            }),
          ),
        t.size > Kl && t.delete(t.keys().next().value),
        null)
  }
  function a(e, t, i, a, o) {
    const s = Math.floor(a / ln) * ln
    const c = Math.round((a - i) / ln) * ln
    return r(`h|${e}|${t}|${c}|${o}|${s}|${n()}`, async () =>
      (await bmsApi.history(e, t, dn(s - c), dn(s), o)).map((e) => ({
        t: Date.parse(e.t),
        v: e.v,
      })),
    )
  }
  function o(e) {
    const t = Date.now()
    return r(`e|${e}|${bn(t)}|${n()}`, async () => {
      const n = wl(await bmsApi.meterReadings(e, dn(Kt(t) - gn), dn(t)))
      return {
        readings: n,
        intervals: Tl(n),
      }
    })
  }
  function s(t) {
    const n = o(t)
    const r = e.snapshot?.devices[t]
    if (!n || !r || r.quality !== 'good') return null
    const i = bn(Date.now())
    const a = n.readings.find((e) => e.t === i)
    return !a || a.v == null || r.values.kwhReading == null || a.serial !== r.values.serial
      ? null
      : {
          start: i,
          end: Date.now(),
          kwh: Math.max(0, r.values.kwhReading - a.v),
        }
  }
  function l(e, t, n, r = false) {
    const i = o(e)
    if (!i) return null
    const a = El(i.intervals, t, n)
    const c = r ? s(e) : null
    if (c) a.kwh += c.kwh
    a.partialKwh = c ? c.kwh : 0
    return a
  }
  function u(e) {
    const t = o(e)
    if (!t) return null
    const n = Date.now()
    return {
      today: l(e, Wt(n), n, true),
      month: l(e, Gt(n), n, true),
      resets: t.intervals.filter((e) => e.kind === 'reset' && e.start >= Gt(n)),
    }
  }
  function d(e, t) {
    const n = o(e)
    if (!n) return null
    const r = Date.now()
    const i = s(e)
    const a = []
    for (let e = 0; e < 24; e++) {
      const o = t + e * mn
      const s = String(e).padStart(2, '0')
      const c = n.intervals.find((e) => e.start === o)
      if (o > r) {
        a.push({
          t: o,
          label: s,
          value: null,
          kind: 'future',
        })
      } else
        i && i.start === o
          ? a.push({
              t: o,
              label: s,
              value: i.kwh,
              kind: 'partial',
              title: `${vn(o)}–`,
            })
          : c
            ? a.push({
                t: o,
                label: s,
                value: c.kwh,
                kind: c.kind,
                note: c.note,
                title: `${yn(o)} ${vn(o)}–${vn(o + mn)}`,
              })
            : a.push({
                t: o,
                label: s,
                value: null,
                kind: o >= bn(r) ? 'future' : 'missing',
              })
    }
    return a
  }
  function f(e, t, n) {
    if (!o(e)) return null
    const r = Date.now()
    const i = []
    for (let a = 0; a < n; a++) {
      const n = t + a * gn
      if (n > r) {
        i.push({
          t: n,
          label: String(a + 1),
          value: null,
          kind: 'future',
        })
        continue
      }
      const o = l(e, n, Math.min(n + gn, r), n === Wt(r))
      const s =
        o.totalH === 0
          ? 'missing'
          : o.resetH
            ? 'reset'
            : o.estimatedH
              ? 'estimated'
              : n === Wt(r)
                ? 'partial'
                : 'measured'
      i.push({
        t: n,
        label: String(a + 1),
        value: o.totalH === 0 ? null : o.kwh,
        kind: s,
        title: yn(n),
        completeness: o.completeness,
      })
    }
    return i
  }
  const p = (e = Dl) => e.every((e) => o(e))
  const m = shallowRef(null)
  let h = null
  const g = shallowRef(0)
  function _() {
    const e = Date.now()
    const t = `${bn(e)}|${n()}`
    if (m.value?.stamp !== t && h !== t) {
      h = t
      g.value = 0
      ;(async () => {
        const n = Wt(e - 395 * gn)
        const r = bn(e)
        const i = new Map()
        let a = 0
        await Promise.all(
          Dl.map(async (e) => {
            const t = wl(await bmsApi.meterReadings(e, dn(n), dn(r)))
            i.set(e, Vl(Tl(t), n))
            g.value = ++a / (Dl.length + 1)
          }),
        )
        const o = await bmsApi.history('SOL-01', 'kw', dn(n), dn(r), mn)
        if (h === t)
          m.value = {
            stamp: t,
            meters: i,
            solar: {
              base: o.length ? Date.parse(o[0].t) : n,
              v: o.map((e) => e.v),
            },
          }
      })()
        .catch(() => void 0)
        .finally(() => {
          if (h === t) h = null
        })
    }
  }
  function v() {
    _()
    return m.value
  }
  function y(e, t, n, r) {
    if (!o(e)) return null
    let i = 0
    let a = 0
    for (let r = Wt(t); r < n; r += gn)
      for (let o of d(e, r) ?? [])
        o.value == null || o.t < t || o.t >= n || (Rl(o.t) ? (i += o.value) : (a += o.value))
    return {
      kwh: i + a,
      on: i,
      off: a,
      baht: zl(r, i, a),
    }
  }
  return {
    hist: a,
    intervals: o,
    partial: s,
    summaryFor: l,
    meterSummary: u,
    hourly: d,
    daily: f,
    touCost: y,
    ready: p,
    long: v,
    longProgress: g,
  }
})
export { useBmsDataStore }
