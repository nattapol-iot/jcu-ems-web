<script>
var st = ['aria-label'],
  on = ['value']
</script>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { errorMessage } from '../api/error.js'
import BmsSkeleton from '../components/bms/BmsSkeleton.vue'
import BmsStatusChip from '../components/bms/BmsStatusChip.vue'
import BmsValue from '../components/bms/BmsValue.vue'
import {
  IconCheck,
  IconCube,
  IconDownload,
  IconFit,
  IconInfo,
  IconPin,
  IconPlus,
  IconRotate,
  IconX,
  IconZoomIn,
  IconZoomOut,
  defineIcon,
} from '../components/icons.js'
import { useBmsActions } from '../composables/useBmsActions.js'
import { useI18n } from '../composables/useI18n.js'
import { useToast } from '../composables/useToast.js'
import {
  D as ye,
  V as Oe,
  W as De,
  _ as x,
  ae as Se,
  c as Ce,
  d as xe,
  e as ve,
  ee as Ee,
  ge as we,
  he as Te,
  i as S,
  ie as b,
  q as _e,
  se as ge,
  ve as be,
  w as y,
} from '../lib/bms.js'
import { Xl as Le, Zl as Ae, du as Ve, fu as We, gu as Ue, ku as Re, nu as Pe } from '../lib/bmsStatus.js'
import { d as Ge, l as Ke, m as Je, o as qe, u as Ye } from '../lib/bmsSvg.js'
import { bmsApi, useBms, useBmsPermissions, useBmsUiStore } from '../stores/bms.js'
const { t } = useI18n()
const { snapshot, model, tr: O, areaName, store } = useBms()
const A = useBmsUiStore()
const j = A.floor
const Nn = useBmsActions()
const Pn = useBmsPermissions()
const M = useToast()
const N = [0, 0, 1000, 640]
const P = N[3] / N[2]
const F = computed(() => Se[j.id])
const I = computed(() => Pn.canLayout())
const L = computed(() => j.edit && I.value)
const R = computed(() => j.vb ?? N)
const z = computed(() => R.value[2] / (j.pxw || 900))
const Fn = computed(() => N[2] / R.value[2])
const In = computed(() => snapshot.value?.gateway.connected ?? true)
watch(
  () => j.id,
  () => {
    if (j.area && b[j.area]?.floorId !== j.id) j.area = null
    if (j.laySel && y[j.laySel]?.floorId !== j.id) j.laySel = null
  },
  {
    immediate: true,
  },
)
const Ln = computed(() => Ye + (j.grid ? Je(z.value) : '') + Ge(j.id, false))
const Rn = computed(() => xe.filter((e) => e.floorId === j.id))
function zn(e, t_, n) {
  const r = n * 0.56
  const i = Math.floor(t_ / r)
  if (e.length <= i) return e
  const a = e.split(' (')[0]
  return a.length <= i ? a : i > 4 ? a.slice(0, i - 1).trimEnd() + '…' : ''
}
const Bn = computed(() =>
  model.value
    ? Rn.value.map((e) => {
        const t_2 = Ve(model.value, e.id)
        const [n, r, i, a] = e.rect
        const o = 11.5 * z.value
        const s = i / z.value > 46 && a / z.value > 22 ? zn(e.name, i / z.value - 16, 11.5) : ''
        const c = (s.length * 11.5 * 0.56 + 10) * z.value
        return {
          a: e,
          inf: t_2,
          x: n,
          y: r,
          w: i,
          h: a,
          showName: !!s,
          label: s,
          lw: c,
          fs: o,
        }
      })
    : [],
)
const Vn = computed(() => (Ee[j.id] ?? []).filter((e) => e.kind === 'outline').map((e) => e.rect))
const Hn = computed(() => (10 * S.K) / z.value)
const Un = computed(() =>
  !model.value || !j.layers.has('fire')
    ? []
    : x
        .filter((e) => e.floorId === j.id && e.type === 'fire_zone')
        .map((e) => {
          const t_3 = model.value.state(e.id)
          const n = Le(t_3.status)
          const r = `Z${e.zone} ${t_3.status === 'normal' ? O('bms.status.normal') : t_3.status === 'fire' ? 'FIRE' : t_3.valueText}`
          return {
            z: e,
            st: t_3,
            kk: n,
            txt: r,
            wv: 18 + r.length * 7.2,
            show: j.showZones || t_3.status !== 'normal',
            outlines: (e.areaIds ?? []).map((e) => b[e].rect),
            glyph: qe('fire', 13, `var(--st-${n})`, 11, 11),
          }
        })
        .filter((e) => e.show),
)
const Wn = computed(() => z.value * 0.82)
const Gn = computed(() => {
  const e = model.value
  const t_4 = snapshot.value
  return !e || !t_4
    ? []
    : x
        .filter((e) => e.floorId === j.id && e.type !== 'fire_zone' && j.layers.has(be(e)))
        .map((n) => {
          const r = e.state(n.id)
          const i = t_4.devices[n.id]
          const a = Ae(r.status) > 0 || i?.quality !== 'good'
          const o =
            j.labels !== 'none' &&
            (j.labels === 'all' ||
              Fn.value >= 2.2 ||
              a ||
              j.area === n.areaId ||
              A.faceplate === n.id ||
              (L.value && j.laySel === n.id))
          const s = Ue(n, r, t_4, O)
          const c = i?.quality === 'stale' ? 'stale' : i?.quality === 'offline' ? 'off' : ''
          return {
            d: n,
            st: r,
            r: i,
            abnormal: a,
            showLbl: o,
            lbl: s,
            vcls: c,
            vcol: c
              ? ''
              : ['alarm', 'fault', 'fire'].includes(r.status)
                ? 'fill:var(--st-alarm)'
                : r.status === 'warning'
                  ? 'fill:var(--st-warn)'
                  : r.status === 'running'
                    ? 'fill:var(--st-ok)'
                    : '',
            extra: r.current
              ? ''
              : `${i?.quality === 'offline' ? 'Offline' : i?.quality === 'stale' ? (i?.awaiting ? t('fp.vqChip.awaiting') : 'Last known') : 'Unknown'}${r.lastTs ? ' ' + De(r.lastTs) : ''}`,
            lw: Math.max(64, Math.max(s.length, n.id.length) * 6.6 + 12),
            sym: Ke(n, r.status, i?.quality),
            moved: !!t_4.layout?.[n.id],
          }
        })
})
const Kn = (e) =>
  `${L.value ? t('plan2d.moveAria') + ' ' : ''}${e.d.id} ${e.d.name} — ${O(`bms.status.${e.st.status}`)} ${e.lbl}${e.extra ? ` (${e.extra})` : ''}`
const qn = computed(() =>
  Ce.map((e) => ({
    f: e,
    n: (snapshot.value?.alarms ?? []).filter((t_5) => t_5.floorId === e.id && t_5.active).length,
  })),
)
const Jn = computed(() =>
  model.value
    ? we.map((e) => {
        const t_6 = x.filter((t_7) => t_7.floorId === j.id && be(t_7) === e)
        return {
          sy: e,
          icon: defineIcon(Pe[e]),
          n: t_6.filter((e) => e.type !== 'fire_zone').length,
          bad: t_6.filter((e) => Ae(model.value.state(e.id).status) > 0).length,
        }
      })
    : [],
)
function Yn(e) {
  if (j.layers.has(e)) {
    j.layers.delete(e)
  } else j.layers.add(e)
}
function Xn(e) {
  if (j.id !== e) {
    j.id = e
    j.area = null
    j.vb = null
  }
}
function B(e) {
  j.area = e && j.area !== e ? e : null
}
const Zn = computed(() =>
  Bn.value.map((e) => ({
    ...e,
    t0: e.inf.temps[0],
    acOn: e.inf.acs.filter((e) => e.st.status === 'running').length,
  })),
)
const V = computed(() => (j.area ? b[j.area] : null))
const Qn = computed(() =>
  V.value
    ? x.filter(
        (e) =>
          (e.areaId === V.value.id && e.type !== 'fire_zone') ||
          (e.type === 'fire_zone' && e.areaIds?.includes(V.value.id)),
      )
    : [],
)
const $n = [
  {
    d: {
      type: 'temp',
    },
    s: 'normal',
    q: 'good',
    key: 'temp',
  },
  {
    d: {
      type: 'pm',
    },
    s: 'normal',
    q: 'good',
    key: 'pm',
  },
  {
    d: {
      type: 'ac',
    },
    s: 'running',
    q: 'good',
    key: 'acOn',
  },
  {
    d: {
      type: 'ac',
    },
    s: 'off',
    q: 'good',
    key: 'acOff',
  },
  {
    d: {
      type: 'alarm',
    },
    s: 'normal',
    q: 'good',
    key: 'alarm',
  },
  {
    d: {
      type: 'fire_panel',
    },
    s: 'normal',
    q: 'good',
    key: 'fcp',
  },
  {
    d: {
      type: 'util',
      kind: 'comp',
    },
    s: 'running',
    q: 'good',
    key: 'util',
  },
  {
    d: {
      type: 'mach',
      kind: 'fm',
    },
    s: 'idle',
    q: 'good',
    key: 'mach',
  },
  {
    d: {
      type: 'temp',
    },
    s: 'warning',
    q: 'good',
    key: 'warning',
  },
  {
    d: {
      type: 'temp',
    },
    s: 'alarm',
    q: 'good',
    key: 'alarmFault',
  },
  {
    d: {
      type: 'ac',
    },
    s: 'offline',
    q: 'offline',
    key: 'offline',
  },
  {
    d: {
      type: 'temp',
    },
    s: 'normal',
    q: 'stale',
    key: 'stale',
  },
  {
    d: {
      type: 'fire_panel',
    },
    s: 'unknown',
    q: 'stale',
    key: 'unknown',
  },
]
const H = computed(() => Object.keys(snapshot.value?.layout ?? {}).length)
const U = ref([])
const W = computed(() => (L.value && j.laySel ? y[j.laySel] : void 0))
const er = computed(() => (W.value ? ye(W.value.floorId, W.value.posM[0], W.value.posM[1]) : null))
const G = computed(() => (W.value ? ge(W.value.id) : void 0))
const K = ref(false)
async function q(e, t_8, n, r = true) {
  if (!K.value) {
    K.value = true
    try {
      if (r)
        U.value.push({
          id: e,
          prev: snapshot.value?.layout?.[e] ?? null,
        })
      const i = await bmsApi.moveDevice(e, t_8, n)
      store.patch({
        layout: i,
      })
      j.laySel = e
    } catch (e) {
      M.error(errorMessage(e))
    } finally {
      K.value = false
    }
  }
}
async function tr() {
  const e = U.value.pop()
  if (e)
    try {
      const t_9 = e.prev
        ? await bmsApi.moveDevice(e.id, e.prev[0], e.prev[1])
        : await bmsApi.resetLayout(e.id)
      store.patch({
        layout: t_9,
      })
      j.laySel = e.id
      M.info(
        t('plan2d.undone', {
          id: e.id,
        }),
      )
    } catch (e) {
      M.error(errorMessage(e))
    }
}
async function nr(e) {
  U.value.push({
    id: e,
    prev: snapshot.value?.layout?.[e] ?? null,
  })
  try {
    store.patch({
      layout: await bmsApi.resetLayout(e),
    })
  } catch (e) {
    M.error(errorMessage(e))
  }
}
function rr() {
  A.dialog = {
    kind: 'ask',
    title: t('plan2d.resetAll'),
    msg: t('plan2d.resetAllMsg', {
      n: H.value,
    }),
    ok: t('plan2d.resetAll'),
    fn: async () => {
      try {
        store.patch({
          layout: await bmsApi.resetLayout(),
        })
        U.value = []
        M.success(t('plan2d.resetDone'))
      } catch (e) {
        M.error(errorMessage(e))
      }
    },
  }
}
function ir() {
  if (I.value) {
    j.edit = !j.edit
    j.laySel = null
    A.closeFp()
    if (!j.edit)
      M.info(
        H.value
          ? t('plan2d.saved', {
              n: H.value,
            })
          : t('plan2d.exitEdit'),
      )
  } else M.error(t('plan2d.noLayoutPermission'))
}
function ar() {
  const e = JSON.stringify(
    {
      v: 1,
      site: ve.project,
      exported: new Date().toISOString(),
      unit: 'metre (x = east of grid 1, y = south of grid H)',
      positions: snapshot.value?.layout ?? {},
    },
    null,
    2,
  )
  const t_10 = document.createElement('a')
  t_10.href = URL.createObjectURL(
    new Blob([e], {
      type: 'application/json',
    }),
  )
  t_10.download = `jcu-device-layout-${Oe(Date.now())}.json`
  document.body.appendChild(t_10)
  t_10.click()
  t_10.remove()
  setTimeout(() => URL.revokeObjectURL(t_10.href), 1000)
}
async function or(e) {
  const t_11 = e.target
  const n = t_11.files?.[0]
  if (n)
    try {
      let e = null
      try {
        e = JSON.parse(await n.text())
      } catch {
        M.error(t('plan2d.badJson'))
        return
      }
      if (!e?.positions || typeof e.positions != 'object') {
        M.error(t('plan2d.noPositions'))
        return
      }
      const t_12 = await bmsApi.importLayout(e.positions, n.name)
      store.patch({
        layout: t_12.layout,
      })
      U.value = []
      M.success(
        t('plan2d.imported', {
          n: t_12.n,
        }) +
          (t_12.skipped
            ? ` (${t('plan2d.skipped', {
                n: t_12.skipped,
              })})`
            : ''),
      )
    } catch (e) {
      M.error(errorMessage(e))
    } finally {
      t_11.value = ''
    }
}
function sr(e, t_13) {
  const n = W.value
  if (!n) return
  const r = parseFloat(t_13)
  if (Number.isFinite(r)) {
    q(n.id, e === 'x' ? r : n.posM[0], e === 'y' ? r : n.posM[1])
  } else M.error(t('plan2d.badCoord'))
}
const canvas = ref()
const svgEl = ref()
function cr(e) {
  if (e === 'fit') {
    j.vb = null
    return
  }
  const t_14 = R.value.slice()
  const n = e === 'in' ? 0.7 : 1.4
  const r = Te(t_14[2] * n, 120, 1100)
  const i = r * P
  j.vb = [t_14[0] + (t_14[2] - r) / 2, t_14[1] + (t_14[3] - i) / 2, r, i]
}
function lr(e) {
  e.preventDefault()
  const t_15 = R.value.slice()
  const n = svgEl.value.getBoundingClientRect()
  const r = e.deltaY > 0 ? 1.15 : 1 / 1.15
  const i = Te(t_15[2] * r, 120, 1100)
  const a = i * P
  const o = (e.clientX - n.left) / n.width
  const s = (e.clientY - n.top) / n.height
  j.vb = [t_15[0] + (t_15[2] - i) * o, t_15[1] + (t_15[3] - a) * s, i, a]
}
const ur = (e, t_16) => {
  const n = svgEl.value
  const r = n?.getScreenCTM()
  if (!n || !r) return null
  const i = n.createSVGPoint()
  i.x = e
  i.y = t_16
  const a = i.matrixTransform(r.inverse())
  return [a.x, a.y]
}
let X = null
const Z = ref(null)
const Q = ref(false)
let dr = false
function fr(e) {
  const t_17 = e.target
  const n = L.value && e.button === 0 ? t_17.closest('.dev.editable') : null
  if (n) {
    const t_18 = y[n.dataset.id]
    const r = ur(e.clientX, e.clientY)
    if (!t_18 || !r) return
    Z.value = {
      id: t_18.id,
      sx: e.clientX,
      sy: e.clientY,
      off: [r[0] - t_18.pos[0], r[1] - t_18.pos[1]],
      moved: false,
      at: [t_18.pos[0], t_18.pos[1]],
    }
    canvas.value.setPointerCapture(e.pointerId)
    e.preventDefault()
  } else
    t_17.closest('.dev, .room-btn, .plan-zoom') ||
      ((X = {
        x: e.clientX,
        y: e.clientY,
        vb: R.value.slice(),
      }),
      canvas.value.setPointerCapture(e.pointerId),
      (Q.value = true))
}
function pr(e) {
  const t_19 = Z.value
  if (t_19) {
    if (!t_19.moved && Math.hypot(e.clientX - t_19.sx, e.clientY - t_19.sy) < 4) return
    t_19.moved = true
    const n = ur(e.clientX, e.clientY)
    if (n) t_19.at = [n[0] - t_19.off[0], n[1] - t_19.off[1]]
    return
  }
  if (!X) return
  const n = svgEl.value.getBoundingClientRect()
  const r = Math.max(X.vb[2] / n.width, X.vb[3] / n.height)
  j.vb = [X.vb[0] - (e.clientX - X.x) * r, X.vb[1] - (e.clientY - X.y) * r, X.vb[2], X.vb[3]]
}
function mr() {
  const e = Z.value
  if (e) {
    Z.value = null
    if (e.moved) {
      dr = true
      setTimeout(() => (dr = false), 0)
      q(e.id, e.at[0] / S.K - S.OX, e.at[1] / S.K - S.OY)
    }
  } else {
    X = null
    Q.value = false
  }
}
const hr = (e) => (Z.value?.id === e.d.id && Z.value.moved ? Z.value.at : e.d.pos)
function $(e) {
  if (!dr) L.value ? (j.laySel = e) : A.openFp(e)
}
function gr(e, t_20) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    $(t_20)
    return
  }
  if (!L.value || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return
  const n = y[t_20]
  if (!n) return
  e.preventDefault()
  const r = e.shiftKey ? 2 : 0.5
  const i = e.key === 'ArrowLeft' ? -r : e.key === 'ArrowRight' ? r : 0
  const a = e.key === 'ArrowUp' ? -r : e.key === 'ArrowDown' ? r : 0
  q(n.id, n.posM[0] + i, n.posM[1] + a)
}
let _r = null
onMounted(() => {
  _r = new ResizeObserver(() => {
    const e = svgEl.value?.getBoundingClientRect()
    if (!e?.width || !e.height) return
    const t_21 = Math.min(e.width, e.height / P)
    if (Math.abs((j.pxw || 0) - t_21) > 4) j.pxw = t_21
  })
  if (svgEl.value) _r.observe(svgEl.value)
})
onBeforeUnmount(() => _r?.disconnect())
const vr = computed(
  () => !In.value || (model.value?.currentAlarms() ?? []).some((e) => e.severity === 'critical'),
)
</script>

<template>
  <div class="page-head">
    <div>
      <h1>{{ t('plan2d.title', { floor: F.name }) }}</h1>
      <p>
        {{ ve.name }} · {{ t('plan2d.drawing', { d: F.drawing }) }}<span data-demo-only=""> · </span>
        <span class="tag mock">{{ t('plan2d.approx') }}</span>
      </p>
    </div>
    <div class="right row">
      <button
        type="button"
        class="btn"
        :class="{ &quot;is-on&quot;: L }"
        :aria-pressed="L"
        :disabled="!I"
        :title="I ? undefined : t('plan2d.noLayoutPermission')"
        @click="ir"
      >
        <IconPin class="ic ic-sm" aria-hidden="true" />{{ L ? t('plan2d.editing') : t('plan2d.edit') }}</button>
      <button type="button" class="btn" @click="Nn.gotoPath('/monitoring/floor-plan-3d')">
        <IconCube class="ic ic-sm" aria-hidden="true" />{{ t('plan2d.view3d') }}</button>
    </div>
  </div>
  <div v-if="snapshot &amp;&amp; model" class="fv" :class="{ &quot;has-banner&quot;: vr, editing: L }">
    <section class="card plan-wrap">
      <div v-if="L" class="lay-bar" role="region" :aria-label="t('plan2d.editBarAria')">
        <IconPin class="ic ic-sm" aria-hidden="true" />
        <span class="grow">
          <b>{{ t('plan2d.editMode') }}</b> — {{ t('plan2d.editHint') }}</span>
        <button type="button" class="btn btn-sm" :disabled="!U.length" @click="tr">
          <IconRotate class="ic ic-sm" aria-hidden="true" />{{ t('plan2d.undo') }}</button>
        <button type="button" class="btn btn-sm" :disabled="!H" @click="ar">
          <IconDownload class="ic ic-sm" aria-hidden="true" />Export</button>
        <label class="btn btn-sm" for="layout-import" tabindex="0" @keydown.enter="$event.currentTarget.click()">
          <IconPlus class="ic ic-sm" aria-hidden="true" />Import</label>
        <input id="layout-import" type="file" accept="application/json,.json" hidden @change="or">
        <button type="button" class="btn btn-sm" :disabled="!H" @click="rr">{{ t('plan2d.resetAll') }}</button>
        <button type="button" class="btn btn-sm btn-primary" @click="ir">
          <IconCheck class="ic ic-sm" aria-hidden="true" />{{ t('plan2d.done') }}</button>
      </div>
      <div class="plan-tools">
        <div class="seg-tabs" role="group" :aria-label="t('plan2d.floorAria')">
          <button v-for="n in qn" :key="n.f.id" type="button" :aria-pressed="n.f.id === j.id" @click="Xn(n.f.id)">
            {{ n.f.name }}<span v-if="n.n" class="pill-n">{{ n.n }}</span>
          </button>
        </div>
        <div class="chips" role="group" :aria-label="t('plan2d.layerAria')">
          <button
            v-for="n in Jn"
            :key="n.sy"
            type="button"
            class="chip"
            :class="{ on: j.layers.has(n.sy) }"
            :aria-pressed="j.layers.has(n.sy)"
            :disabled="!n.n"
            @click="Yn(n.sy)"
          >
            <component :is="n.icon" class="ic ic-sm" aria-hidden="true" />{{ O(`bms.system.${n.sy}`) }}<span class="cnt">{{ n.n }}</span>
            <span v-if="n.bad" class="pill-n">{{ n.bad }}</span>
          </button>
        </div>
        <div class="right row small" style="gap: 10px">
          <label class="row" style="gap: 6px">
            <input v-model="j.showZones" type="checkbox"> Fire Zone</label>
          <label class="row" style="gap: 6px">
            <input v-model="j.grid" type="checkbox"> Grid</label>
          <div class="seg sm" role="group" :aria-label="t('plan2d.labelsAria')">
            <button type="button" :aria-pressed="j.labels === 'auto'" @click="j.labels = 'auto'">{{ t('plan2d.labelsAuto') }}</button>
            <button type="button" :aria-pressed="j.labels === 'all'" @click="j.labels = 'all'">{{ t('plan2d.labelsAll') }}</button>
          </div>
        </div>
      </div>
      <div
        id="plan-canvas"
        ref="canvas"
        class="plan-canvas"
        :class="{ dragging: Q }"
        @wheel="lr"
        @pointerdown="fr"
        @pointermove="pr"
        @pointerup="mr"
        @pointercancel="mr"
      >
        <svg
          ref="svgEl"
          :viewBox="R.join(' ')"
          class="plan"
          preserveAspectRatio="xMidYMid meet"
          :aria-label="t('plan2d.planAria', { floor: F.name })"
        >
          <rect
            v-for="(e, t_27) in Vn"
            :key="`fp${t_27}`"
            class="p-foot"
            :x="e[0]"
            :y="e[1]"
            :width="e[2]"
            :height="e[3]"
          ></rect>
          <g v-html="Ln"></g>
          <g
            v-for="i in Bn"
            :key="i.a.id"
            class="room-btn"
            tabindex="0"
            role="button"
            :aria-label="t('plan2d.areaAria', { name: i.a.name, st: We(i.inf.cls, O) })"
            @click="B(i.a.id)"
            @keydown.enter="B(i.a.id)"
          >
            <title>{{ i.a.name }}</title>
            <rect
              class="area"
              :class="[`k-${i.a.kind}`, `a-${i.inf.cls}`, { sel: j.area === i.a.id }]"
              :x="i.x"
              :y="i.y"
              :width="i.w"
              :height="i.h"
            ></rect>
            <template v-if="i.showName">
              <rect class="room-pill" :x="i.x + 3 * z" :y="i.y + 3 * z" :width="i.lw" :height="i.fs + 6 * z" :rx="4 * z"></rect>
              <text class="room-label" :x="i.x + 8 * z" :y="i.y + i.fs + 4.5 * z" :style="{ fontSize: `${i.fs}px` }">{{ i.label }}</text>
            </template>
          </g>
          <template v-for="i in Un">
            <rect
              v-for="(e, t_28) in i.outlines"
              :key="t_28"
              class="zone-out"
              :class="i.st.status"
              :x="e[0] + 3"
              :y="e[1] + 3"
              :width="e[2] - 6"
              :height="e[3] - 6"
              :style="{ strokeWidth: `${2 * z}px`, strokeDasharray: `${6 * z} ${4 * z}` }"
            ></rect>
            <g
              class="dev"
              :class="{ editable: L, lsel: L &amp;&amp; j.laySel === i.z.id }"
              :data-id="i.z.id"
              tabindex="0"
              role="button"
              :aria-label="`Fire ${i.z.name} ${i.st.valueText}`"
              :transform="`translate(${i.z.pos[0]},${i.z.pos[1]}) scale(${z})`"
              @click="$(i.z.id)"
              @keydown="gr($event, i.z.id)"
            >
              <rect class="dev-ring" x="-4" y="-4" :width="i.wv + 8" height="30" rx="5"></rect>
              <rect
                x="0"
                y="0"
                :width="i.wv"
                height="22"
                rx="11"
                :fill="i.kk === 'unknown' ? 'url(#hatch-unknown)' : `var(--st-${i.kk}-bg)`"
                :stroke="`var(--st-${i.kk})`"
                stroke-width="1.5"
                :stroke-dasharray="i.kk === 'unknown' ? '2 3' : undefined"
              ></rect>
              <g v-html="i.glyph"></g>
              <text x="20" y="15.5" :style="{ font: '600 12px var(--font-sans)', fill: `var(--st-${i.kk})` }">{{ i.txt }}</text>
            </g>
          </template>
          <g
            v-for="i in Gn"
            :key="i.d.id"
            class="dev"
            :class="{ sel: A.faceplate === i.d.id, abn: i.abnormal, editable: L, moved: L &amp;&amp; i.moved, lsel: L &amp;&amp; j.laySel === i.d.id, dragging: Z?.id === i.d.id &amp;&amp; Z.moved }"
            :data-id="i.d.id"
            tabindex="0"
            role="button"
            :aria-label="Kn(i)"
            :transform="`translate(${hr(i)[0]},${hr(i)[1]}) scale(${Wn})`"
            @click="$(i.d.id)"
            @keydown="gr($event, i.d.id)"
          >
            <circle class="dev-ring" :r="i.d.type === 'ac' ? 24 : 21"></circle>
            <circle
              v-if="i.abnormal &amp;&amp; i.vcls === ''"
              class="dev-pulse"
              :class="['alarm', 'fault', 'fire'].includes(i.st.status) ? 'p-alarm' : 'p-warn'"
              r="20"
            ></circle>
            <g v-html="i.sym"></g>
            <g v-if="i.showLbl" class="dev-label" :transform="`translate(${i.d.type === 'ac' ? 22 : 18},-15)`">
              <rect :width="i.lw" :height="i.extra ? 44 : 32" rx="4"></rect>
              <text class="tagt" x="6" y="12">{{ i.d.id }}</text>
              <text class="valt" :class="i.vcls" x="6" y="26" :style="i.vcol">{{ i.lbl }}</text>
              <text
                v-if="i.extra"
                x="6"
                y="39"
                :style="{ font: 'italic 10.5px var(--font-sans)', fill: i.r?.quality === 'stale' ? 'var(--st-stale)' : 'var(--text-3)' }"
              >
                {{ i.extra }}</text>
            </g>
          </g>
        </svg>
        <div class="plan-zoom">
          <button type="button" class="icon-btn" :aria-label="t('chart.zoomIn')" @click="cr('in')">
            <IconZoomIn class="ic" aria-hidden="true" />
          </button>
          <button type="button" class="icon-btn" :aria-label="t('chart.zoomOut')" @click="cr('out')">
            <IconZoomOut class="ic" aria-hidden="true" />
          </button>
          <button type="button" class="icon-btn" :aria-label="t('plan2d.fit')" @click="cr('fit')">
            <IconFit class="ic" aria-hidden="true" />
          </button>
        </div>
        <div class="plan-scale" aria-hidden="true">
          <span class="ps-n">
            N<i></i>
          </span>
          <span class="ps-bar" :style="{ width: `${Math.round(Hn)}px` }">
            <b>10 m</b>
          </span>
        </div>
        <div class="plan-sim">
          <span class="tag">{{ L ? t('plan2d.simEdit') : t('plan2d.simPan') }} · {{ t('plan2d.simZoom') }} · ×{{ _e(Fn, 1) }}</span>
        </div>
      </div>
    </section>
    <div class="fv-side">
      <section v-if="L" class="card lay-card">
        <div class="card-h">
          <h3>
            <IconPin class="ic ic-sm" aria-hidden="true" /> {{ t('plan2d.editCard') }}</h3>
          <span class="badge">{{ t('plan2d.movedN', { n: H }) }}</span>
        </div>
        <div class="card-b">
          <template v-if="W &amp;&amp; G">
            <div class="t1" style="font-weight: 600">{{ W.id }} · {{ W.name }}</div>
            <div class="small muted" style="margin: 2px 0 10px">
              {{ t('plan2d.room') }} <template v-if="er">
                <b>{{ er.name }}</b> ({{ t('plan2d.roomAuto') }})</template>
              <template v-else>
                <b class="c-warn">{{ t('plan2d.outside') }}</b> — {{ t('plan2d.outsideHint', { room: areaName(W.areaId) }) }}</template>
            </div>
            <div class="row" style="gap: 8px; align-items: flex-end">
              <div class="field" style="flex: 1">
                <label for="lay-x">{{ t('plan2d.x') }}</label>
                <input
                  id="lay-x"
                  class="input"
                  type="number"
                  step="0.1"
                  :value="W.posM[0]"
                  @change="sr('x', $event.target.value)"
                >
              </div>
              <div class="field" style="flex: 1">
                <label for="lay-y">{{ t('plan2d.y') }}</label>
                <input
                  id="lay-y"
                  class="input"
                  type="number"
                  step="0.1"
                  :value="W.posM[1]"
                  @change="sr('y', $event.target.value)"
                >
              </div>
            </div>
            <div class="small muted" style="margin-top: 6px">{{ t('plan2d.drawingPos', { x: G.posM[0], y: G.posM[1] }) }}</div>
            <div class="row wrap" style="gap: 8px; margin-top: 10px">
              <button type="button" class="btn btn-sm" :disabled="!snapshot.layout?.[W.id]" @click="nr(W.id)">
                <IconRotate class="ic ic-sm" aria-hidden="true" />{{ t('plan2d.resetOne') }}</button>
              <button type="button" class="btn btn-sm" @click="A.openFp(W.id)">
                <IconInfo class="ic ic-sm" aria-hidden="true" />Faceplate</button>
            </div>
          </template>
          <div v-else class="small muted">{{ t('plan2d.pickHint') }}</div>
        </div>
      </section>
      <section v-if="V" class="card">
        <div class="card-h">
          <h3>{{ V.name }}</h3>
          <button type="button" class="icon-btn right" :aria-label="t('plan2d.clearArea')" @click="j.area = null">
            <IconX class="ic ic-sm" aria-hidden="true" />
          </button>
        </div>
        <ul class="mini-list" style="max-height: 340px; overflow: auto">
          <li v-for="n in Qn" :key="n.id">
            <button type="button" :class="{ &quot;is-sel&quot;: A.faceplate === n.id }" @click="A.openFp(n.id)">
              <component :is="Re(n)" class="ic ic-sm" aria-hidden="true" />
              <span class="grow">
                <div class="t1">{{ n.id }} · {{ n.name }}</div>
                <div class="t2">
                  <BmsValue :state="model.state(n.id)" />
                  <template v-if="n.type === 'temp'"> · {{ model.state(n.id).rhText }}%RH</template>
                </div>
              </span>
              <BmsStatusChip :status="model.state(n.id).status" />
            </button>
          </li>
          <template v-if="Qn.length"></template>
          <li v-else class="small muted" style="padding: 10px 16px">{{ t('plan2d.noDevices') }}</li>
        </ul>
      </section>
      <section class="card">
        <div class="card-h">
          <h3>{{ t('plan2d.areasIn', { floor: F.name, n: Rn.length }) }}</h3>
        </div>
        <ul class="mini-list area-list">
          <li v-for="n in Zn" :key="n.a.id">
            <button type="button" :aria-current="j.area === n.a.id" @click="B(n.a.id)">
              <span class="grow">
                {{ n.a.name }} <div class="small muted">
                  {{ t('plan2d.nDevices', { n: n.inf.devs.length }) }}<template v-if="n.t0"> · {{ n.t0.st.valueText }}°C / {{ n.t0.st.rhText }}%</template>
                  <template v-if="n.inf.acs.length"> · {{ t('plan2d.acOn', { on: n.acOn, n: n.inf.acs.length }) }}</template>
                </div>
              </span>
              <BmsStatusChip v-if="n.inf.fire" status="fire" label="FIRE" />
              <BmsStatusChip v-else-if="n.inf.hasAlarm" status="alarm" />
              <BmsStatusChip v-else-if="n.inf.hasWarn" status="warning" />
              <BmsStatusChip v-else-if="n.inf.offline" status="offline" />
              <BmsStatusChip v-else-if="n.inf.unknown" status="unknown" />
              <BmsStatusChip v-else-if="n.inf.devs.length" status="normal" />
              <span v-else class="small muted">{{ t('plan2d.noDevicesShort') }}</span>
            </button>
          </li>
        </ul>
      </section>
      <section class="card">
        <div class="card-h">
          <h3>Legend</h3>
        </div>
        <div class="card-b">
          <div class="legend">
            <div v-for="n in $n" :key="n.key" class="lg">
              <svg viewBox="-24 -24 48 48" v-html="Ke(n.d, n.s, n.q)"></svg>{{ t(`plan2d.lg.${n.key}`) }}</div>
          </div>
          <div class="small muted" style="margin-top: 8px">{{ t('plan2d.legendNote') }}</div>
        </div>
      </section>
    </div>
  </div>
  <BmsSkeleton v-else layout="plan" :height="520" />
</template>
