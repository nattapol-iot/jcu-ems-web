import { V as date, W as time } from './bms.js'

export function temperatureRows(room, setpoint, power) {
  const targets = new Map(setpoint.map((p) => [p.t, p.v]))
  const states = new Map(power.map((p) => [p.t, p.v]))
  return room
    .map(({ t, v }) => {
      const target = targets.get(t)
      return {
        time: date(t) + ' ' + time(t),
        room: v,
        target,
        power: states.get(t),
        delta: Number.isFinite(v) && Number.isFinite(target) ? Number((v - target).toFixed(1)) : null,
      }
    })
    .reverse()
}

export function temperatureStats(rows) {
  const valid = rows.filter((r) => Number.isFinite(r.room))
  if (!valid.length) return null
  return {
    count: valid.length,
    mean: valid.reduce((sum, r) => sum + r.room, 0) / valid.length,
    min: valid.reduce((a, b) => (a.room <= b.room ? a : b)),
    max: valid.reduce((a, b) => (a.room >= b.room ? a : b)),
  }
}
