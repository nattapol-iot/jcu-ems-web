import { ICON_PATHS } from '../components/icons.js'
import { ee as n, o as t } from './bms.js'
import { Xl as i, eu as r } from './bmsStatus.js'
const a = (e) =>
  String(e ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
function o(t, n, r, i = 0, a = 0) {
  const o = n / 24
  return `<g transform="translate(${i - n / 2},${a - n / 2}) scale(${o})" fill="none" stroke="${r}" stroke-width="${1.9 / Math.max(o, 0.6)}" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS[t]}</g>`
}
function s(e, t, n) {
  const r = i(e)
  if (['ok', 'run', 'off'].includes(r)) return ''
  const a = {
    alarm: '!',
    warn: '!',
    offline: '×',
    unknown: '?',
    stale: '',
  }
  const o = `var(--st-${r})`
  return `${r === 'warn' ? `<path d="M${t} ${n - 8} L${t + 8} ${n + 6} L${t - 8} ${n + 6}Z" fill="${o}" stroke="var(--surface)" stroke-width="1.5"/>` : `<circle cx="${t}" cy="${n}" r="7.5" fill="${o}" stroke="var(--surface)" stroke-width="1.5"/>`}<text x="${t}" y="${n + (r === 'warn' ? 4.5 : 3.8)}" text-anchor="middle" style="font:700 11px var(--font-sans);fill:var(--surface)">${a[r] ?? ''}</text>`
}
const c = (e, t) =>
  `<circle cx="${e}" cy="${t}" r="7.5" fill="var(--st-stale)" stroke="var(--surface)" stroke-width="1.5"/>${o('clock', 11, 'var(--surface)', e, t)}`
function l(e, t, n) {
  const a = e.type
  const l = i(t)
  const u = `var(--st-${l})`
  const d = l === 'unknown' ? 'url(#hatch-unknown)' : `var(--st-${l}-bg)`
  const f = l === 'offline' ? 'stroke-dasharray="4 3"' : l === 'unknown' ? 'stroke-dasharray="2 3"' : ''
  let p
  p =
    a === 'temp'
      ? `<circle r="14" class="dev-sym" fill="${d}" stroke="${u}" ${f}/>${o('temp', 18, u)}`
      : a === 'pm'
        ? `<rect x="-14" y="-14" width="28" height="28" rx="3" class="dev-sym" fill="${d}" stroke="${u}" ${f}/>${o('energy', 17, u)}`
        : a === 'ac'
          ? `<rect x="-19" y="-12" width="38" height="24" rx="5" class="dev-sym" fill="${d}" stroke="${u}" ${f}/>${o('snow', 15, u)}`
          : a === 'fire_panel'
            ? `<path d="M0 -16 L14 -8 L14 8 L0 16 L-14 8 L-14 -8Z" class="dev-sym" fill="${d}" stroke="${u}" ${f}/>${o('fire', 16, u)}`
            : a === 'fire_zone'
              ? `<circle r="12" class="dev-sym" fill="${d}" stroke="${u}" ${f}/>${o('fire', 13, u)}`
              : a === 'alarm'
                ? `<path d="M0 -15 L14 11 L-14 11Z" class="dev-sym" fill="${d}" stroke="${u}" stroke-linejoin="round" ${f}/>${o('siren', 12, u, 0, 3)}`
                : a === 'util'
                  ? `<rect x="-15" y="-15" width="30" height="30" rx="8" class="dev-sym" fill="${d}" stroke="${u}" ${f}/>${o(r(e), 17, u)}`
                  : a === 'mach'
                    ? e.kind === 'tank'
                      ? `<circle r="13" class="dev-sym" fill="${d}" stroke="${u}" ${f}/>${o('tank', 15, u)}`
                      : `<rect x="-14" y="-11" width="28" height="22" rx="3" class="dev-sym" fill="${d}" stroke="${u}" ${f}/>${o(r(e), 14, u)}`
                    : `<circle r="12" fill="${d}" stroke="${u}"/>`
  const m = a === 'ac' ? 18 : 13
  const h = n === 'stale' && !['alarm', 'warn', 'offline', 'unknown'].includes(l) ? c(m, -12) : s(t, m, -12)
  return p + h
}
const u = `<defs>
  <pattern id="hatch-fire" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="10" stroke="var(--st-alarm)" stroke-width="3" opacity=".25"/></pattern>
  <pattern id="hatch-unknown" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="var(--st-unknown-bg)"/><line x1="0" y1="0" x2="0" y2="6" stroke="var(--st-unknown-bd)" stroke-width="1.5"/></pattern>
  <pattern id="hatch-void" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="9" stroke="var(--plan-wall)" stroke-width="1" opacity=".35"/></pattern>
  <pattern id="pv" width="14" height="9" patternUnits="userSpaceOnUse"><rect width="14" height="9" fill="var(--plan-pv-bg)"/><rect x="1" y="1" width="12" height="7" fill="var(--plan-pv)" opacity=".55"/></pattern>
</defs>`
function d(e, t) {
  return (n[e] ?? [])
    .map((e) => {
      const [n, r, i, o] = e.rect
      return e.kind === 'outline'
        ? `<rect class="p-outline" x="${n}" y="${r}" width="${i}" height="${o}"/>`
        : e.kind === 'shelf'
          ? `<rect class="p-shelf" x="${n}" y="${r}" width="${i}" height="${o}"/>`
          : e.kind === 'rack'
            ? t
              ? ''
              : `<g class="p-rack"><rect x="${n - 3}" y="${r - 3}" width="${i + 6}" height="${o + 6}"/><title>${a(e.label)}</title></g>`
            : e.kind === 'void'
              ? `<g><rect class="p-void" x="${n}" y="${r}" width="${i}" height="${o}"/>${t ? '' : `<text class="p-sub" x="${n + i / 2}" y="${r + o / 2}" text-anchor="middle">${a(e.label)}</text>`}</g>`
              : `<g><rect class="p-corr" x="${n}" y="${r}" width="${i}" height="${o}"/>${t || o < 12 ? '' : `<text class="p-sub" x="${n + i / 2}" y="${r + o / 2 + 4}" text-anchor="middle">${a(e.label)}</text>`}</g>`
    })
    .join('')
}
const f = [
  ['1', 0],
  ['2', 10],
  ['3', 20],
  ['4', 28],
  ['5', 38],
  ['6', 48],
  ['7', 58],
  ['8', 91],
  ['9', 103],
]
const p = [
  ['H', 0],
  ['G', 7.5],
  ['F', 16.5],
  ['E', 25.5],
  ['D', 35.5],
  ['C', 45.5],
  ['B', 54.5],
  ['A', 63.5],
]
function m(e) {
  const n = 10 * e
  return `<g class="p-grid">${f
    .map(([e, r]) => {
      const [i] = t(r, 0)
      return `<line x1="${i}" y1="${t(0, -3.5)[1]}" x2="${i}" y2="${t(0, 71.5)[1]}"/><text x="${i}" y="${t(0, -3.3)[1] + n}" text-anchor="middle" style="font-size:${n}px">${e}</text>`
    })
    .join('')}${p
    .map(([e, r]) => {
      const [, i] = t(0, r)
      return `<line x1="${t(-13, 0)[0]}" y1="${i}" x2="${t(105, 0)[0]}" y2="${i}"/><text x="${t(-12.6, 0)[0]}" y="${i + n / 3}" style="font-size:${n}px">${e}</text>`
    })
    .join('')}</g>`
}
export { d, l, m, o, u }
