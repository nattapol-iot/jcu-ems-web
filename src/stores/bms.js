import { computed, onBeforeUnmount, onMounted, reactive, ref, shallowRef } from 'vue'
import { defineStore, storeToRefs } from 'pinia'
import { createLazyApi, errorMessage, isRetryable } from '../api/error.js'
import { useI18n } from '../composables/useI18n.js'
import { hasMessage } from '../i18n/index.js'
import { T as sn, ae as $t, ie as Zt, le as Qt, w as Ht, we as pn } from '../lib/bms.js'
import { useSessionStore } from './session.js'
const bmsApi = createLazyApi(() => import('../mock/bmsMockApi.js').then((e) => e.mockBmsApi))
function usePermission() {
  return {
    can: useSessionStore().can,
  }
}
const useBmsStore = defineStore('bms', () => {
  const e = shallowRef(null)
  const t = ref(null)
  const n = ref(false)
  const r = ref(false)
  let i = 0
  let a = null
  let o = null
  const s = computed(() => (e.value ? pn(e.value) : null))
  async function l() {
    return (
      o ||
      ((r.value = true),
      (o = bmsApi
        .snapshot()
        .then((n) => {
          Qt(n.layout ?? {})
          e.value = n
          t.value = null
        })
        .catch((e) => {
          t.value = errorMessage(e)
          n.value = isRetryable(e)
        })
        .finally(() => {
          r.value = false
          o = null
        })),
      o)
    )
  }
  function u() {
    if ((a && clearTimeout(a), !i)) return
    const t = e.value?.gateway.pollMs ?? 5000
    a = setTimeout(async () => {
      await l()
      u()
    }, t)
  }
  function d() {
    i++
    if (i === 1) l().then(u)
  }
  function f() {
    i = Math.max(0, i - 1)
    if (!i && a) {
      clearTimeout(a)
      a = null
    }
  }
  function p(t) {
    e.value &&=
      (t.layout && Qt(t.layout),
      {
        ...e.value,
        ...t,
      })
  }
  return {
    snapshot: e,
    model: s,
    error: t,
    retryable: n,
    loading: r,
    refresh: l,
    acquire: d,
    release: f,
    patch: p,
  }
})
function useBms() {
  const e = useBmsStore()
  onMounted(() => e.acquire())
  onBeforeUnmount(() => e.release())
  const { snapshot: t, model: n, error: r, retryable: i } = storeToRefs(e)
  return {
    store: e,
    snapshot: t,
    model: n,
    error: r,
    retryable: i,
    ...useBmsText(),
  }
}
function useBmsText() {
  const { t: e } = useI18n()
  function t(t) {
    if (!t?.key) return ''
    const n = {}
    for (let [e, r] of Object.entries(t.params ?? {}))
      (typeof r == 'string' && r.startsWith('@')) || (n[e] = r)
    const r = (t, n) => (hasMessage(t) ? e(t, n) : t)
    return ((e) => {
      const i = {
        ...n,
      }
      for (let [e, a] of Object.entries(t.params ?? {}))
        typeof a == 'string' && a.startsWith('@') && (i[e] = r(a.slice(1), n))
      return r(e, i)
    })(t.key)
  }
  function n(t, n = '') {
    return hasMessage(t) ? e(t) : n || t
  }
  const r = (t, n) => (hasMessage(t) ? e(t, n) : t)
  function i(e, t = Date.now()) {
    if (e == null) return r('bms.vq.nodata')
    const n = Math.max(0, Math.round((t - e) / 1000))
    if (n < 60)
      return r('bmsUi.ago.sec', {
        n,
      })
    const i = Math.floor(n / 60)
    if (i < 60)
      return r('bmsUi.ago.min', {
        n: i,
      })
    const a = Math.floor(i / 60)
    return a < 24
      ? r('bmsUi.ago.hm', {
          h: a,
          m: i % 60,
        })
      : r('bmsUi.ago.day', {
          n: Math.floor(a / 24),
        })
  }
  function a(e) {
    const t = Math.round(e / 60000)
    if (t < 60)
      return r('bmsUi.dur.min', {
        n: t,
      })
    const n = Math.floor(t / 60)
    return t % 60
      ? r('bmsUi.dur.hm', {
          h: n,
          m: t % 60,
        })
      : r('bmsUi.dur.h', {
          h: n,
        })
  }
  return {
    bt: t,
    tk: n,
    tr: r,
    ago: i,
    duration: a,
    floorName: (e) => (e ? ($t[e]?.name ?? e) : '—'),
    areaName: (e) => (e ? (Zt[e]?.name ?? e) : '—'),
    devLabel: (e) => Ht[e]?.name ?? sn[e]?.name ?? e,
  }
}
function useBmsPermissions() {
  const { can: e } = usePermission()
  return {
    canControl: () => e('hvac', 'edit'),
    canAck: () => e('alarm-center', 'edit'),
    canSettings: () => e('monitoring-setting', 'edit'),
    canLayout: () => e('floor-plan', 'edit'),
    canGroups: () => e('consumption-group', 'edit'),
  }
}
const ds = (e, t = {}) => ({
  preset: e,
  dFrom: '',
  dTo: '',
  tFrom: '',
  tTo: '',
  hFrom: 0,
  hTo: 24,
  ...t,
})
const useBmsUiStore = defineStore('bmsUi', () => {
  const e = ref(null)
  const t = ref(0)
  const n = reactive({})
  const r = ref(null)
  function i(n) {
    if (e.value !== n) t.value++
    e.value = n
    r.value = null
  }
  function a() {
    e.value = null
    r.value = null
  }
  function o(e, t) {
    const r = e?.devices[t]?.values ?? {}
    return {
      power: r.power ?? null,
      setpoint: r.setpoint ?? null,
      mode: r.mode,
      fan: r.fan,
      overrideMin: 0,
      ...n[t],
    }
  }
  function s(e, t) {
    const r = n[t] ?? {}
    const i = e?.devices[t]?.values ?? {}
    const a = {}
    for (let e of ['power', 'setpoint', 'mode', 'fan'])
      e in r &&
        r[e] !== void 0 &&
        r[e] !== i[e] &&
        Object.assign(a, {
          [e]: r[e],
        })
    if (r.overrideMin) a.overrideMin = r.overrideMin
    return a
  }
  function l(e, t) {
    n[e] = {
      ...n[e],
      ...t,
    }
  }
  function d(e) {
    delete n[e]
  }
  function f() {
    for (let e of Object.keys(n)) delete n[e]
    r.value = null
  }
  const p = shallowRef(null)
  const m = ref(0)
  function h(e) {
    p.value = {
      step: 'select',
      targets: new Set(e),
      changes: {},
      runId: null,
    }
  }
  const g = () => {
    p.value &&= {
      ...p.value,
    }
    m.value++
  }
  const _ = shallowRef(null)
  const v = ref(false)
  const y = reactive({
    q: '',
    type: '',
    floor: '',
    area: '',
    status: '',
    via: '',
    sort: {
      key: 'tag',
      dir: 'asc',
    },
  })
  const b = reactive({
    id: 'F1',
    area: null,
    vb: null,
    showZones: false,
    layers: new Set(['ac', 'temp', 'pm', 'alarm', 'fire', 'util', 'mach']),
    labels: 'auto',
    grid: false,
    pxw: 900,
    edit: false,
    laySel: null,
  })
  const x = reactive({
    floors: 'both',
    explode: true,
    names: true,
    cam: 'iso',
    camReq: 0,
    area: null,
    zoomReq: null,
  })
  const S = reactive({
    series: [
      {
        dev: 'TH-105',
        point: 'temp',
      },
      {
        dev: 'TH-105',
        point: 'rh',
      },
    ],
    ...ds('24h'),
    addDev: 'TH-101',
    addPoint: '',
  })
  const C = reactive({
    scope: 'DPM-01',
    mode: 'hour',
  })
  const w = reactive({
    period: 'day',
  })
  const T = reactive({
    ...ds('30d'),
    dayType: 'all',
    gran: 'auto',
    scope: 'all',
    metric: 'kwh',
    split: 'group',
  })
  const E = reactive({
    floor: 'all',
    filter: 'all',
    view: 'cards',
    sel: new Set(),
    trend: 'AC-201',
    ...ds('24h'),
  })
  function D() {
    return _.value
      ? ((_.value = null), true)
      : p.value
        ? ((p.value = null), true)
        : v.value
          ? ((v.value = false), true)
          : e.value
            ? (a(), true)
            : false
  }
  return {
    faceplate: e,
    fpSeq: t,
    desired: n,
    review: r,
    openFp: i,
    closeFp: a,
    draftFor: o,
    changesOf: s,
    setDraft: l,
    clearDraft: d,
    clearAllDrafts: f,
    group: p,
    groupTick: m,
    openGroup: h,
    touchGroup: g,
    dialog: _,
    scenarioOpen: v,
    eq: y,
    floor: b,
    v3d: x,
    tr: S,
    en: C,
    ed: w,
    ea: T,
    hv: E,
    escape: D,
  }
})
export { bmsApi, useBms, useBmsPermissions, useBmsStore, useBmsText, useBmsUiStore, usePermission }
