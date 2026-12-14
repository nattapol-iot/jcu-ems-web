import { w as Ht } from './bms.js'
const Oc = {
  temp: [
    {
      p: 'temp',
      unit: '°C',
    },
    {
      p: 'rh',
      unit: '%RH',
      digits: 0,
    },
  ],
  util: [
    {
      p: 'kw',
      unit: 'kW',
      kinds: ['solar', 'comp', 'chiller'],
    },
    {
      p: 'pressure',
      unit: 'bar',
      digits: 2,
      kinds: ['comp'],
    },
    {
      p: 'supplyT',
      unit: '°C',
      kinds: ['chiller'],
    },
    {
      p: 'returnT',
      unit: '°C',
      kinds: ['chiller'],
    },
    {
      p: 'cond',
      unit: 'µS/cm',
      digits: 2,
      kinds: ['purewater'],
    },
    {
      p: 'tank',
      unit: '%',
      digits: 0,
      kinds: ['purewater'],
    },
    {
      p: 'ph',
      unit: 'pH',
      kinds: ['wastewater'],
    },
    {
      p: 'level',
      unit: '%',
      digits: 0,
      kinds: ['wastewater'],
    },
  ],
  mach: [
    {
      p: 'count',
      unit: 'pcs',
      digits: 0,
      kinds: ['fm', 'line'],
    },
    {
      p: 'levelPct',
      unit: '%',
      digits: 0,
      kinds: ['tank'],
    },
    {
      p: 'dp',
      unit: 'Pa',
      digits: 0,
      kinds: ['scr'],
    },
  ],
  pm: [
    {
      p: 'kw',
      unit: 'kW',
    },
    {
      p: 'amp',
      unit: 'A',
    },
    {
      p: 'vLN',
      unit: 'V',
      digits: 1,
    },
    {
      p: 'pf',
      unit: 'PF',
      digits: 2,
    },
    {
      p: 'hz',
      unit: 'Hz',
      digits: 2,
    },
  ],
  ac: [
    {
      p: 'roomTemp',
      unit: '°C',
    },
    {
      p: 'setpoint',
      unit: '°C',
      step: true,
    },
    {
      p: 'power',
      unit: 'On/Off',
      step: true,
    },
  ],
}
const kc = (e) =>
  e ? (Oc[e.type] ?? []).filter((t) => !t.kinds || (e.kind && t.kinds.includes(e.kind))) : []
const Ac = (e, t) => kc(Ht[e]).find((e) => e.p === t)
const jc = (e, t) => `trends.pt.${Ht[e]?.type ?? 'x'}.${t}`
const Mc = ['var(--ch-1)', 'var(--ch-2)', 'var(--ch-3)', 'var(--ch-4)']
const Nc = [
  [
    {
      dev: 'TH-101',
      point: 'temp',
    },
    {
      dev: 'TH-105',
      point: 'temp',
    },
    {
      dev: 'TH-105',
      point: 'rh',
    },
  ],
  [
    {
      dev: 'TH-111',
      point: 'temp',
    },
    {
      dev: 'TH-112',
      point: 'temp',
    },
    {
      dev: 'TH-113',
      point: 'temp',
    },
  ],
  [
    {
      dev: 'AC-201',
      point: 'roomTemp',
    },
    {
      dev: 'AC-201',
      point: 'setpoint',
    },
  ],
  [
    {
      dev: 'DPM-01',
      point: 'kw',
    },
    {
      dev: 'SOL-01',
      point: 'kw',
    },
    {
      dev: 'DPM-03',
      point: 'kw',
    },
  ],
  [
    {
      dev: 'CMP-02',
      point: 'pressure',
    },
    {
      dev: 'CMP-02',
      point: 'kw',
    },
  ],
]
export { Ac, Mc, Nc, jc, kc }
