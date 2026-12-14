import { defineComponent, h } from 'vue'
const ICON_PATHS = {
  overview:
    '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
  floor: '<path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2z"/><path d="M9 3v16M15 5v16"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  volume:
    '<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07M19.07 4.93a10 10 0 0 1 0 14.14"/>',
  volumeOff: '<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m22 9-6 6M16 9l6 6"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
  bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  trend: '<path d="M3 3v18h18"/><path d="M7 15l4-5 4 3 5-7"/>',
  energy: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  log: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  settings:
    '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68 1.65 1.65 0 0 0 10 3.17V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.22.6.77 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  temp: '<path d="M14 14.76V4.5a2.5 2.5 0 0 0-5 0v10.26a4.5 4.5 0 1 0 5 0z"/><path d="M11.5 10v7"/>',
  meter: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M12.5 7.5L9.5 12.5h4l-1 4"/>',
  fire: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  ac: '<rect x="2" y="4" width="20" height="9" rx="2"/><path d="M6 9.5h12"/><path d="M7 16.5c0 1.5-1 2.5-1 2.5M12 16.5v3M17 16.5c0 1.5 1 2.5 1 2.5"/>',
  gateway:
    '<rect x="3" y="13" width="18" height="7" rx="1.5"/><path d="M7 16.5h.01M11 16.5h.01"/><path d="M12 13V9"/><path d="M8.5 6.5a5 5 0 0 1 7 0M6 4a8.5 8.5 0 0 1 12 0"/>',
  building:
    '<rect x="4" y="2" width="16" height="20" rx="1"/><path d="M9 22v-4h6v4M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16 9.8"/>',
  x: '<path d="M18 6L6 18M6 6l12 12"/>',
  xCircle: '<circle cx="12" cy="12" r="9"/><path d="M15 9l-6 6M9 9l6 6"/>',
  warn: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  alarm: '<path d="M7.86 2h8.28L22 7.86v8.28L16.14 22H7.86L2 16.14V7.86z"/><path d="M12 8v4M12 16h.01"/>',
  linkOff:
    '<path d="M9 17H7A5 5 0 0 1 7 7"/><path d="M15 7h2a5 5 0 0 1 4 8"/><path d="M8 12h4"/><path d="M2 2l20 20"/>',
  unknown: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  power: '<path d="M18.36 6.64a9 9 0 1 1-12.73 0"/><path d="M12 2v10"/>',
  powerOff: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  zoomIn: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M11 8v6M8 11h6"/>',
  zoomOut: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M8 11h6"/>',
  fit: '<path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  flask:
    '<path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 0 0 1.3 2h12.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5M12 15V3"/>',
  chevronRight: '<path d="M9 18l6-6-6-6"/>',
  chevronDown: '<path d="M6 9l6 6 6-6"/>',
  chevronUp: '<path d="M6 15l6-6 6 6"/>',
  sortAsc: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  sortDesc: '<path d="M12 5v14M19 12l-7 7-7-7"/>',
  filter: '<path d="M22 3H2l8 9.46V19l4 2v-8.54z"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  hourglass:
    '<path d="M5 22h14M5 2h14M17 22v-4.17a2 2 0 0 0-.59-1.42L12 12l-4.41 4.41A2 2 0 0 0 7 17.83V22M7 2v4.17a2 2 0 0 0 .59 1.42L12 12l4.41-4.41A2 2 0 0 0 17 6.17V2"/>',
  group:
    '<rect x="2" y="3" width="9" height="6" rx="1.5"/><rect x="13" y="3" width="9" height="6" rx="1.5"/><rect x="2" y="15" width="9" height="6" rx="1.5"/><rect x="13" y="15" width="9" height="6" rx="1.5"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  layers: '<path d="M12 2l10 5-10 5L2 7z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>',
  snow: '<path d="M12 2v20M4.9 7l14.2 10M19.1 7L4.9 17"/>',
  cube: '<path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.3 7L12 12l8.7-5M12 22V12"/>',
  network:
    '<rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="17" width="6" height="5" rx="1"/><rect x="16" y="17" width="6" height="5" rx="1"/><path d="M12 7v5M5 17v-2a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v2M12 12v2"/>',
  factory:
    '<path d="M2 20h20M4 20V10l5 3V10l5 3V10l5 3V4h1a1 1 0 0 1 1 1v15"/><path d="M8 17h1M13 17h1M18 17h1"/>',
  solar: '<path d="M4 15h16l-2-8H6z"/><path d="M5 11h14M12 7v8M9 7l-1 8M15 7l1 8M12 15v4M8 19h8"/>',
  droplet: '<path d="M12 2.7l5.7 5.7a8 8 0 1 1-11.4 0z"/>',
  wind: '<path d="M17.7 7.7A2.5 2.5 0 1 1 19.5 12H2M9.6 4.6A2 2 0 1 1 11 8H2M12.6 19.4A2 2 0 1 0 14 16H2"/>',
  tank: '<ellipse cx="12" cy="5" rx="7" ry="3"/><path d="M5 5v14c0 1.7 3.1 3 7 3s7-1.3 7-3V5"/><path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3"/>',
  gauge: '<path d="M12 14l4-4"/><path d="M3.3 19a10 10 0 1 1 17.4 0z"/>',
  pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  panel: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/>',
  box: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M3 12h18"/>',
  siren: '<path d="M7 18v-6a5 5 0 1 1 10 0v6"/><path d="M5 21h14v-3H5zM12 3V1M4.2 5.2L3 4M19.8 5.2L21 4"/>',
  rotate: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  flame:
    '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>',
  thermo: '<path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/>',
  fan: '<circle cx="12" cy="12" r="2"/><path d="M12 10c0-4 1-7 4-7 2 0 2 3 0 5M14 12c4 0 7 1 7 4 0 2-3 2-5 0M12 14c0 4-1 7-4 7-2 0-2-3 0-5M10 12c-4 0-7-1-7-4 0-2 3-2 5 0"/>',
  home: '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  eyeOff:
    '<path d="M10.6 5.1A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.1 4M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2M2 2l20 20"/>',
  arrowLeft: '<path d="M19 12H5M12 19l-7-7 7-7"/>',
  chevronLeft: '<path d="M15 18l-6-6 6-6"/>',
  sort: '<path d="M8 9l4-5 4 5M8 15l4 5 4-5"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  fileSheet:
    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8M12 13v4"/>',
  filePdf:
    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 15h6"/>',
  grip: '<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',
  image:
    '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/>',
  key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3L21 2M17 6l3 3M15 8l2 2"/>',
  loader: '<path d="M21 12a9 9 0 1 1-6.2-8.6"/>',
  logOut: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  expand: '<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>',
  compress: '<path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/>',
  pencil: '<path d="M17 3a2.8 2.8 0 0 1 4 4L7.5 20.5 2 22l1.5-5.5z"/><path d="M15 5l4 4"/>',
  play: '<path d="M6 4l14 8-14 8z"/>',
  save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
  stop: '<rect x="5" y="5" width="14" height="14" rx="2"/>',
  stopwatch: '<circle cx="12" cy="14" r="8"/><path d="M12 10v4l2 2M10 2h4"/>',
  trash:
    '<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6"/>',
  undo: '<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-15-6.7L3 13"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8l-5-5-5 5M12 3v12"/>',
  wrench:
    '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
  history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l4 2"/>',
  users:
    '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  briefcase:
    '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  sitemap:
    '<rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="17" width="6" height="5" rx="1"/><rect x="16" y="17" width="6" height="5" rx="1"/><rect x="9" y="17" width="6" height="5" rx="1"/><path d="M12 7v10M5 17v-3h14v3"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  chip: '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v4M15 1v4M9 19v4M15 19v4M1 9h4M1 15h4M19 9h4M19 15h4"/>',
  chart: '<path d="M3 3v18h18"/><path d="M8 17V9M13 17V5M18 17v-7"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  insight: '<path d="M3 3v18h18"/><circle cx="15" cy="10" r="4"/><path d="M18 13l3 3"/>',
}
function defineIcon(e) {
  return defineComponent({
    name: `Icon-${e}`,
    setup(t, { attrs: n }) {
      return () =>
        h('svg', {
          xmlns: 'http://www.w3.org/2000/svg',
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          'stroke-width': 1.75,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          focusable: 'false',
          innerHTML: ICON_PATHS[e],
          ...n,
        })
    },
  })
}
defineIcon('grid')
defineIcon('more')
const IconSortDesc = defineIcon('sortDesc')
defineIcon('arrowLeft')
const IconSortAsc = defineIcon('sortAsc')
const IconSort = defineIcon('sort')
const IconBell = defineIcon('bell')
defineIcon('calendar')
defineIcon('chart')
const IconCheck = defineIcon('check')
const IconChevronDown = defineIcon('chevronDown')
const IconChevronLeft = defineIcon('chevronLeft')
const IconChevronRight = defineIcon('chevronRight')
const IconChevronUp = defineIcon('chevronUp')
defineIcon('home')
const IconAlarm = defineIcon('alarm')
const IconCheckCircle = defineIcon('checkCircle')
const IconClock = defineIcon('clock')
const IconDownload = defineIcon('download')
const IconEye = defineIcon('eye')
const IconEyeOff = defineIcon('eyeOff')
const IconFileSheet = defineIcon('fileSheet')
const IconLog_ = defineIcon('log')
defineIcon('filePdf')
const IconFlask = defineIcon('flask')
const IconGlobe = defineIcon('globe')
const IconGrip = defineIcon('grip')
const IconImage = defineIcon('image')
const IconKey = defineIcon('key')
const IconLoader = defineIcon('loader')
const IconLogOut = defineIcon('logOut')
const IconMinus = defineIcon('minus')
defineIcon('expand')
defineIcon('compress')
defineIcon('menu')
const IconMoon = defineIcon('moon')
const IconPencil = defineIcon('pencil')
defineIcon('play')
const IconPlus = defineIcon('plus')
const IconRotate = defineIcon('rotate')
defineIcon('save')
const IconSearch_ = defineIcon('search')
const IconSearch = defineIcon('search')
const IconShield = defineIcon('shield')
const IconBan = defineIcon('ban')
defineIcon('stop')
defineIcon('stopwatch')
const IconSun = defineIcon('sun')
const IconTrash = defineIcon('trash')
defineIcon('undo')
const IconUpload = defineIcon('upload')
const IconUser = defineIcon('user')
const IconLinkOff_ = defineIcon('linkOff')
defineIcon('wrench')
const IconX = defineIcon('x')
const IconZoomIn = defineIcon('zoomIn')
const IconZoomOut = defineIcon('zoomOut')
const IconPanel = defineIcon('panel')
defineIcon('history')
const IconTemp = defineIcon('temp')
defineIcon('energy')
const IconSnow = defineIcon('snow')
const IconFire = defineIcon('fire')
const IconSiren = defineIcon('siren')
const IconGauge = defineIcon('gauge')
const IconFactory = defineIcon('factory')
const IconPower = defineIcon('power')
const IconPowerOff = defineIcon('powerOff')
const IconPause = defineIcon('pause')
const IconWarn = defineIcon('warn')
const IconInfo = defineIcon('info')
const IconUnknown = defineIcon('unknown')
const IconLinkOff = defineIcon('linkOff')
const IconHourglass = defineIcon('hourglass')
const IconXCircle = defineIcon('xCircle')
const IconPin = defineIcon('pin')
const IconLock = defineIcon('lock')
const IconAc = defineIcon('ac')
const IconMeter = defineIcon('meter')
const IconSolar = defineIcon('solar')
const IconDroplet = defineIcon('droplet')
const IconWind = defineIcon('wind')
const IconTank = defineIcon('tank')
const IconBox = defineIcon('box')
const IconEnergy = defineIcon('energy')
const IconNetwork = defineIcon('network')
const IconTrend = defineIcon('trend')
const IconGroup = defineIcon('group')
const IconFloor = defineIcon('floor')
const IconCube = defineIcon('cube')
const IconLayers = defineIcon('layers')
const IconOverview = defineIcon('overview')
defineIcon('gateway')
const IconFit = defineIcon('fit')
defineIcon('volume')
defineIcon('volumeOff')
const IconList = defineIcon('list')
const IconLog = defineIcon('log')
const IconLeaf = defineIcon('leaf')
const IconFan = defineIcon('fan')
defineIcon('filter')
defineIcon('building')
const IconSettings = defineIcon('settings')
export {
  ICON_PATHS,
  IconAc,
  IconAlarm,
  IconBan,
  IconBell,
  IconBox,
  IconCheck,
  IconCheckCircle,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconChevronUp,
  IconClock,
  IconCube,
  IconDownload,
  IconDroplet,
  IconEnergy,
  IconEye,
  IconEyeOff,
  IconFactory,
  IconFan,
  IconFileSheet,
  IconFire,
  IconFit,
  IconFlask,
  IconFloor,
  IconGauge,
  IconGlobe,
  IconGrip,
  IconGroup,
  IconHourglass,
  IconImage,
  IconInfo,
  IconKey,
  IconLayers,
  IconLeaf,
  IconLinkOff,
  IconLinkOff_,
  IconList,
  IconLoader,
  IconLock,
  IconLog,
  IconLogOut,
  IconLog_,
  IconMeter,
  IconMinus,
  IconMoon,
  IconNetwork,
  IconOverview,
  IconPanel,
  IconPause,
  IconPencil,
  IconPin,
  IconPlus,
  IconPower,
  IconPowerOff,
  IconRotate,
  IconSearch,
  IconSearch_,
  IconSettings,
  IconShield,
  IconSiren,
  IconSnow,
  IconSolar,
  IconSort,
  IconSortAsc,
  IconSortDesc,
  IconSun,
  IconTank,
  IconTemp,
  IconTrash,
  IconTrend,
  IconUnknown,
  IconUpload,
  IconUser,
  IconWarn,
  IconWind,
  IconX,
  IconXCircle,
  IconZoomIn,
  IconZoomOut,
  defineIcon,
}
