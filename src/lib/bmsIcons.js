import { defineIcon } from '../components/icons.js'
const cc = Object.fromEntries(
  Object.entries({
    home: 'home',
    settings: 'settings',
    users: 'users',
    briefcase: 'briefcase',
    building: 'building',
    list: 'sitemap',
    chart: 'trend',
    monitor: 'overview',
    gauge: 'overview',
    map: 'floor',
    cube: 'cube',
    snowflake: 'ac',
    bell: 'bell',
    equipment: 'list',
    network: 'network',
    insight: 'insight',
    analysis: 'gauge',
    leaf: 'leaf',
    bolt: 'meter',
    layers: 'group',
    history: 'log',
    sliders: 'settings',
    clock: 'clock',
    wrench: 'wrench',
    database: 'layers',
    calendar: 'calendar',
    rotate: 'rotate',
  }).map(([e, t]) => [e, defineIcon(t)]),
)
const lc = defineIcon('info')
Object.keys(cc)
function uc(e) {
  return (e && cc[e]) || lc
}
export { uc }
