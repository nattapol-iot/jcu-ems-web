import { F as g, I as v, L as y, M as S, P as h, V as w, W as C, de as _, j as x, ue as b } from './bms.js'
const T = (e) => {
  const [t, n] = String(e || '00:00')
    .split(':')
    .map(Number)
  return (t || 0) * x + (n || 0) * b
}
const E = {
  '1h': (e) => [e - x, e],
  '8h': (e) => [e - 8 * x, e],
  '24h': (e) => [e - S, e],
  today: (e) => [h(e), e],
  yesterday: (e) => [h(e) - S, h(e)],
  '7d': (e) => [h(e) - 6 * S, e],
  '30d': (e) => [h(e) - 29 * S, e],
  month: (e) => [g(e), e],
  lastMonth: (e) => [v(e), g(e)],
  '12m': (e) => [y(e, -11), e],
}
function D(e, t = 'clock', n = 0, r = Date.now()) {
  let i
  let a
  if (e.preset !== 'custom' && E[e.preset]) {
    ;[i, a] = E[e.preset](r)
  } else {
    i = _(e.dFrom || w(r)) + (t === 'clock' ? T(e.tFrom || '00:00') : 0)
    a = _(e.dTo || w(r)) + (t === 'clock' ? T(e.tTo || '23:59') + b : S)
  }
  a = Math.min(a, r)
  i = Math.max(i, n || 0)
  if (i >= a) i = a - x
  return {
    from: i,
    to: a,
  }
}
function O(e) {
  return w(e.from) === w(e.to - 1) ? `${w(e.from)} ${C(e.from)}–${C(e.to)}` : `${w(e.from)} – ${w(e.to - 1)}`
}
export { D, O }
