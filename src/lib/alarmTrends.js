import { P as startOfDay, M as day } from './bms.js'

export function alarmDays(rows, now, length) {
  const first = startOfDay(now) - (length - 1) * day
  const days = Array.from({ length }, (_, i) => ({ date: first + i * day, alarms: [] }))
  const seen = new Set()
  for (const row of rows) {
    const time = Date.parse(row.startTs)
    const bucket = days[Math.floor((time - first) / day)]
    if (!bucket || time > now || seen.has(row.id)) continue
    seen.add(row.id)
    bucket.alarms.push(row)
  }
  return days
}

export function rankAlarms(rows) {
  const groups = new Map()
  for (const row of rows) {
    const key = JSON.stringify([row.deviceId, row.key])
    if (!groups.has(key)) groups.set(key, { key, row, count: 0 })
    groups.get(key).count++
  }
  let total = 0
  return [...groups.values()]
    .sort((a, b) => b.count - a.count || a.key.localeCompare(b.key))
    .map((group) => ({ ...group, cumulative: (total += group.count) / rows.length }))
}
