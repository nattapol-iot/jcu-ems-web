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

// Match timestamps rather than array positions when one unit has missing samples.
export function alignTemperatures(series) {
  const times = [...new Set(series.flatMap((s) => s.points.map((p) => p.t)))].sort((a, b) => a - b)
  return series.map((s) => {
    const samples = new Map(s.points.map((p) => [p.t, p.v]))
    const points = times.map((t) => ({ t, v: samples.get(t) ?? null }))
    return { ...s, points, stats: temperatureStats(temperatureRows(points, [], [])) }
  })
}
