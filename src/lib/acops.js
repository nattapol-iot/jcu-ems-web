const e = {
  'mon-fri': 'Mon–Fri',
  'mon-sat': 'Mon–Sat',
  every: 'Every day',
  sat: 'Sat',
  sun: 'Sun',
}
const t = {
  cool: 'Cool',
  fan: 'Fan',
  auto: 'Auto',
}
const n = {
  any: 'Any',
  majority: 'Majority',
  all: 'All',
}
const r = {
  'all-off': 'All OFF',
  sunday: 'Sunday pattern',
}
const i = {
  weekly: 'Weekly',
  daily: 'Daily',
}
const a = (e) =>
  e
    .split(/[\s,]+/)
    .map((e) => e.trim().toUpperCase())
    .filter(Boolean)
export { a, e, i, n, r, t }
