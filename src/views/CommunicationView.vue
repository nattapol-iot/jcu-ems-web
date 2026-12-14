<script>
var E = 1308,
  D = 604,
  O = 172,
  Qe = 4
</script>

<script setup>
import { computed, onBeforeUnmount, ref } from 'vue'
import BmsSkeleton from '../components/bms/BmsSkeleton.vue'
import BmsStatusChip from '../components/bms/BmsStatusChip.vue'
import { IconChevronRight, IconFit, IconList, IconX, IconZoomIn, IconZoomOut } from '../components/icons.js'
import { useBmsActions } from '../composables/useBmsActions.js'
import { useI18n } from '../composables/useI18n.js'
import { G as se, K as oe, T as _, _ as ce, h as y, he as v } from '../lib/bms.js'
import { Xl as C, mu as S, pu as x, tu as fe } from '../lib/bmsStatus.js'
import { o as w } from '../lib/bmsSvg.js'
import { useBms } from '../stores/bms.js'
const { t } = useI18n()
const { snapshot, model, tr } = useBms()
const et = useBmsActions()
const M = (e) => 20 + e * 184 + O / 2
const N = (e, t_, n) => (e.length * n <= t_ ? e : e.slice(0, Math.max(1, Math.floor(t_ / n) - 1)) + '…')
const P = (e) => ce.filter((t_2) => t_2.type === e).length
const tt = computed(() => {
  const e = snapshot.value?.gateway.connected ? 'normal' : 'unknown'
  return [
    {
      id: 'SRV',
      cx: E / 2,
      y: 16,
      w: 270,
      h: 60,
      icon: 'panel',
      title: 'EMS server PEGASUS',
      sub: 'Dell R450 · Server room 2F',
      state: e,
    },
    {
      id: 'OA',
      cx: E / 2,
      y: 118,
      w: 300,
      h: 70,
      icon: 'network',
      title: 'SB OA network switch',
      sub: 'JCU OA network · by others',
      byOthers: true,
    },
    {
      id: 'DIII',
      cx: M(0),
      y: 250,
      h: 80,
      icon: 'ac',
      title: 'Daikin DMS502B51',
      sub: 'BACnet/IP · BMS panel',
    },
    {
      id: 'PLC',
      cx: M(2),
      y: 250,
      w: 240,
      h: 80,
      icon: 'chip',
      title: 'BMS panel KV-8000',
      sub: 'KV-XLE02 · SLMP / BACnet / Modbus',
    },
    {
      id: 'GW40',
      cx: M(4),
      y: 250,
      h: 80,
      icon: 'gateway',
      title: 'Gateway 4.0',
      sub: 'Comp ×2 · Chiller',
    },
    {
      id: 'CONV',
      cx: M(5),
      y: 250,
      h: 80,
      icon: 'gateway',
      title: 'JB-F1R3 / JB-F2R2',
      sub: 'RS-485 → Ethernet',
    },
    {
      id: 'L-OA',
      cx: M(6),
      y: 250,
      h: 66,
      icon: 'solar',
      title: 'Solar · PW · WW',
      sub: 'Sungrow · SB LAN',
      path: 'OA',
    },
    {
      id: 'L-DIII',
      cx: M(0),
      y: 402,
      h: 66,
      icon: 'fan',
      title: 'Daikin VRV',
      sub: t('network.leafAc', {
        n: P('ac'),
      }),
      path: 'DIII',
    },
    {
      id: 'PUC',
      cx: M(1),
      y: 402,
      h: 74,
      icon: 'siren',
      title: 'PUC Module',
      sub: 'Alarm panel TB-2F',
    },
    {
      id: 'EDGE',
      cx: M(2),
      y: 402,
      h: 74,
      icon: 'gateway',
      title: 'Edge gateway',
      sub: 'Modbus RTU → IP',
    },
    {
      id: 'PMS',
      cx: M(3),
      y: 402,
      h: 74,
      icon: 'factory',
      title: 'PMS VLAN',
      sub: 'KV-8000 / iQ-R',
    },
    {
      id: 'L-CONV',
      cx: M(5),
      y: 402,
      h: 66,
      icon: 'thermo',
      title: 'T&H sensors',
      sub: t('network.leafTh', {
        n: P('temp'),
      }),
      path: 'CONV',
    },
    {
      id: 'L-PUC',
      cx: M(1),
      y: 528,
      h: 60,
      icon: 'fire',
      title: 'TB-1…6 + FCP',
      sub: t('network.leafAlarm', {
        n: P('alarm'),
      }),
      path: 'PUC',
    },
    {
      id: 'L-EDGE',
      cx: M(2),
      y: 528,
      h: 60,
      icon: 'meter',
      title: 'DPM',
      sub: t('network.leafDpm', {
        n: P('pm'),
      }),
      path: 'EDGE',
    },
    {
      id: 'L-PMS',
      cx: M(3),
      y: 528,
      h: 60,
      icon: 'factory',
      title: 'PMS machines',
      sub: t('network.leafPms', {
        n: P('mach'),
      }),
      path: 'PMS',
    },
  ]
})
const nt = computed(() => {
  const e = snapshot.value
  const t_3 = model.value
  return !e || !t_3
    ? []
    : tt.value.map((n) => {
        const r = n.w ?? O
        const i = n.path ?? (_[n.id] ? n.id : null)
        const a = n.state ?? (i ? x(e, i) : 'normal')
        const o = C(a)
        const s = _[n.id] ? S(t_3, n.id) : null
        const c = s
          ? `${t('network.points', {
              n: s.n,
            })}${
              s.bad
                ? ' · ' +
                  t('network.bad', {
                    n: s.bad,
                  })
                : s.stale
                  ? ` · Stale ${s.stale}`
                  : ''
            }`
          : ''
        return {
          ...n,
          w: r,
          tt: N(n.title, r - 48 - 26, 7.4),
          ts: N(n.sub, r - 48 - 8, 5.9),
          x: n.cx - r / 2,
          pid: i,
          s: a,
          k: o,
          foot: c,
          bad: !!s?.bad,
          ico: w(n.icon, 18, `var(--st-${o === 'ok' || o === 'run' ? 'ok' : o})`, 0, 0),
          stIcon: w(fe[a] ?? 'unknown', 16, `var(--st-${o})`),
        }
      })
})
const F = (e, t_4, n, r, i) =>
  i.map(([i, a]) => ({
    pts: [
      [e, t_4],
      [e, n],
      [i, n],
      [i, r],
    ],
    pid: a,
    label: '',
  }))
const rt = [
  {
    pts: [
      [E / 2, 76],
      [E / 2, 118],
    ],
    pid: null,
    label: 'Ethernet',
  },
  ...F(E / 2, 188, 219, 250, [
    [M(0), 'DIII'],
    [M(2), 'PLC'],
    [M(4), 'GW40'],
    [M(5), 'CONV'],
    [M(6), 'OA'],
  ]),
  {
    pts: [
      [M(0), 330],
      [M(0), 402],
    ],
    pid: 'DIII',
    label: 'DIII-Net',
  },
  ...F(M(2), 330, 366, 402, [
    [M(1), 'PUC'],
    [M(2), 'EDGE'],
    [M(3), 'PMS'],
  ]),
  {
    pts: [
      [M(5), 330],
      [M(5), 402],
    ],
    pid: 'CONV',
    label: 'RS-485',
  },
  {
    pts: [
      [M(1), 476],
      [M(1), 528],
    ],
    pid: 'PUC',
    label: '',
  },
  {
    pts: [
      [M(2), 476],
      [M(2), 528],
    ],
    pid: 'EDGE',
    label: '',
  },
  {
    pts: [
      [M(3), 476],
      [M(3), 528],
    ],
    pid: 'PMS',
    label: '',
  },
]
const it = computed(() =>
  rt.map((e) => {
    const t_5 = e.pid && snapshot.value ? x(snapshot.value, e.pid) : 'normal'
    const n = e.pts[0]
    const r = e.pts[1]
    return {
      ...e,
      s: t_5,
      d: 'M' + e.pts.map((e) => e.join(',')).join(' L'),
      lx: (n[0] + r[0]) / 2 + 8,
      ly: (n[1] + r[1]) / 2 + 4,
    }
  }),
)
const I = computed(() => {
  const e = snapshot.value
  const t_6 = model.value
  return !e || !t_6
    ? []
    : y.map((n) => {
        const r = x(e, n.id)
        return {
          p: n,
          c: S(t_6, n.id),
          s: r,
          since: e.paths[n.id]?.downSince,
        }
      })
})
const L = computed(() => I.value.filter((e) => e.s === 'normal').length)
const at = (e) =>
  e === 'normal' ? 'Online' : t(e === 'offline' ? 'network.disconnected' : 'network.unknownUp')
const R = ref(null)
const listEl = ref()
function B(e, t_7 = false) {
  if (e) {
    R.value = R.value === e ? null : e
    if (t_7 && R.value)
      requestAnimationFrame(() =>
        listEl.value?.querySelector(`[data-pid="${e}"]`)?.scrollIntoView({
          block: 'nearest',
          behavior: 'smooth',
        }),
      )
  }
}
function V(e) {
  if (e)
    et.eqFilter({
      via: e,
    })
}
const H = computed(() => {
  const e = R.value
  if (!e) return null
  const t_8 = new Set([e])
  let n = true
  for (; n;) {
    n = false
    for (let e of y) e.parent && t_8.has(e.parent) && !t_8.has(e.id) && (t_8.add(e.id), (n = true))
  }
  return t_8
})
const ot = (e) => !H.value || (e.pid != null && H.value.has(e.pid))
const svgEl = ref()
const W = ref({
  x: 0,
  y: 0,
  w: E,
  h: D,
})
const G = computed(() => E / W.value.w)
function K(e, t_9, n) {
  const r = (n * D) / E
  W.value = {
    x: v(e, -327, E * 1.25 - n),
    y: v(t_9, -151, D * 1.25 - r),
    w: n,
    h: r,
  }
}
function q(e, t_10) {
  const n = svgEl.value
  const r = n?.getScreenCTM()
  if (!n || !r)
    return {
      x: W.value.x + W.value.w / 2,
      y: W.value.y + W.value.h / 2,
    }
  const i = new DOMPoint(e, t_10).matrixTransform(r.inverse())
  return {
    x: i.x,
    y: i.y,
  }
}
function J(e, t_11, n) {
  const r = W.value
  const i = v(r.w / e, E / Qe, E)
  const a = i / r.w
  const o = t_11 ?? r.x + r.w / 2
  const s = n ?? r.y + r.h / 2
  if (i >= 1307.5) return Y()
  K(o - (o - r.x) * a, s - (s - r.y) * a, i)
}
function Y() {
  W.value = {
    x: 0,
    y: 0,
    w: E,
    h: D,
  }
}
function st(e) {
  e.preventDefault()
  const t_12 = q(e.clientX, e.clientY)
  J(Math.exp(-e.deltaY * 0.0015), t_12.x, t_12.y)
}
const X = new Map()
let Z = null
let Q = false
function ct(e) {
  if (e.button !== 0 && e.pointerType === 'mouse') return
  X.set(e.pointerId, {
    x: e.clientX,
    y: e.clientY,
  })
  const [t_13, n] = [...X.values()]
  Z = {
    x: e.clientX,
    y: e.clientY,
    vx: W.value.x,
    vy: W.value.y,
    moved: false,
    pinch: t_13 && n ? Math.hypot(t_13.x - n.x, t_13.y - n.y) : 0,
    w: W.value.w,
  }
}
function lt(e) {
  if (!Z || !X.has(e.pointerId)) return
  X.set(e.pointerId, {
    x: e.clientX,
    y: e.clientY,
  })
  const [t_14, n] = [...X.values()]
  if (t_14 && n && Z.pinch) {
    const e = Math.hypot(t_14.x - n.x, t_14.y - n.y)
    const r = q((t_14.x + n.x) / 2, (t_14.y + n.y) / 2)
    J(Z.w / W.value.w / (Z.pinch / e) || 1, r.x, r.y)
    Z.moved = true
    return
  }
  const r = e.clientX - Z.x
  const i = e.clientY - Z.y
  if (!Z.moved && Math.hypot(r, i) < 5) return
  if (!Z.moved) e.currentTarget.setPointerCapture?.(e.pointerId)
  Z.moved = true
  const a = svgEl.value?.getScreenCTM()
  const o = a ? a.a : 1
  K(Z.vx - r / o, Z.vy - i / o, W.value.w)
}
function $(e) {
  X.delete(e.pointerId)
  if (Z?.moved) Q = true
  if (!X.size) Z = null
}
function ut(e) {
  if (Q) {
    Q = false
  } else B(e, true)
}
function dt() {
  if (Q) {
    Q = false
  } else R.value = null
}
function ft(e) {
  if (e.key === '+' || e.key === '=') {
    J(1.25)
  } else e.key === '-' ? J(0.8) : e.key === '0' ? Y() : e.key === 'Escape' && (R.value = null)
}
onBeforeUnmount(() => X.clear())
</script>

<template>
  <div class="pg-fit">
    <div v-if="snapshot" class="net2 fill-row">
      <section class="card net2-map fill">
        <div class="card-h">
          <h2>{{ t('network.aria') }}</h2>
        </div>
        <div class="net2-stage" :class="{ &quot;has-sel&quot;: !!R }">
          <svg
            ref="svgEl"
            :viewBox="`${W.x} ${W.y} ${W.w} ${W.h}`"
            class="net2-svg"
            role="group"
            tabindex="0"
            :aria-label="t('network.aria')"
            @wheel="st"
            @pointerdown="ct"
            @pointermove="lt"
            @pointerup="$"
            @pointercancel="$"
            @dblclick.self="Y"
            @keydown="ft"
          >
            <defs>
              <pattern id="net2-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="1" class="net2-dot"></circle>
              </pattern>
            </defs>
            <rect :x="-1308" :y="-604" :width="E * 3" :height="D * 3" fill="url(#net2-grid)" @click="dt"></rect>
            <template v-for="(e, r) in it">
              <path
                class="nl"
                :class="[`nl-${e.s}`, { dim: H &amp;&amp; !(e.pid &amp;&amp; H.has(e.pid)), hot: R &amp;&amp; e.pid === R }]"
                :d="e.d"
              ></path>
              <text v-if="e.label" class="nl-t" :x="e.lx" :y="e.ly">{{ e.label }}</text>
            </template>
            <g
              v-for="r in nt"
              :key="r.id"
              class="nn2"
              :class="[`k-${r.k}`, { &quot;by-others&quot;: r.byOthers, dim: !ot(r), on: R &amp;&amp; r.pid === R, link: !!r.pid }]"
              :tabindex="r.pid ? 0 : undefined"
              :role="r.pid ? 'button' : undefined"
              :aria-pressed="r.pid ? R === r.pid : undefined"
              :aria-label="`${r.title} — ${tr(`bms.status.${r.s}`)}`"
              :transform="`translate(${r.x},${r.y})`"
              @click.stop="ut(r.pid)"
              @dblclick.stop="V(r.pid)"
              @keydown.enter="B(r.pid, true)"
            >
              <rect class="nn2-box" :width="r.w" :height="r.h" rx="10"></rect>
              <rect class="nn2-bar" :width="5" :height="r.h" rx="2.5"></rect>
              <circle class="nn2-ic" cx="26" cy="24" r="14"></circle>
              <g transform="translate(26,24)" v-html="r.ico"></g>
              <title>{{ r.title }} — {{ r.sub }}</title>
              <text class="nn2-t" x="48" y="22">{{ r.tt }}</text>
              <text class="nn2-s" x="48" y="39">{{ r.ts }}</text>
              <text v-if="r.foot" class="nn2-f" :class="{ bad: r.bad }" x="14" :y="r.h - 11">{{ r.foot }}</text>
              <g :transform="`translate(${r.w - 18},18)`" v-html="r.stIcon"></g>
            </g>
          </svg>
          <div class="net2-zoom" role="group" :aria-label="t('network.zoomAria')">
            <button type="button" class="icon-btn" :aria-label="t('chart.zoomIn')" :disabled="G >= 3.99" @click="J(1.3)">
              <IconZoomIn class="ic" aria-hidden="true" />
            </button>
            <span class="net2-z mono">{{ Math.round(G * 100) }}%</span>
            <button
              type="button"
              class="icon-btn"
              :aria-label="t('chart.zoomOut')"
              :disabled="G <= 1.01"
              @click="J(1 / 1.3)"
            >
              <IconZoomOut class="ic" aria-hidden="true" />
            </button>
            <button
              type="button"
              class="icon-btn"
              :aria-label="t('network.fit')"
              :title="t('network.fit')"
              :disabled="G <= 1.01"
              @click="Y"
            >
              <IconFit class="ic" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div class="tbl-foot net2-lg">
          <span class="lg-sw">
            <i class="ln ok"></i>Online</span>
          <span class="lg-sw">
            <i class="ln off"></i>{{ t('network.lgOff') }}</span>
          <span class="lg-sw">
            <i class="ln unk"></i>{{ t('network.lgUnk') }}</span>
          <span class="lg-sw">
            <i class="sw by-o"></i>By others (JCU / SB Telecom)</span>
          <span class="net2-hint muted">{{ t('network.hint') }}</span>
        </div>
      </section>
      <section class="card net2-side fill">
        <div class="card-h">
          <h2>{{ t('network.paths', { n: y.length }) }}</h2>
          <span class="tag" :class="L === y.length ? 'st-ok' : 'st-alarm'">{{ t('network.onlineN', { n: L, total: y.length }) }}</span>
        </div>
        <ul ref="listEl" class="net2-list scroll-y">
          <li v-for="r in I" :key="r.p.id" :data-pid="r.p.id">
            <div class="np" :class="[`k-${C(r.s)}`, { on: R === r.p.id }]">
              <button type="button" class="np-h" :aria-expanded="R === r.p.id" @click="B(r.p.id)">
                <span class="np-id mono">{{ r.p.id }}</span>
                <span class="np-n">{{ r.p.name }}</span>
                <BmsStatusChip :status="r.s" :label="at(r.s)" />
              </button>
              <div class="np-m small muted">
                <span>{{ r.p.protocol }}</span>
                <span v-if="r.p.parent">← {{ r.p.parent }}</span>
                <span class="mono">
                  {{ t('network.points', { n: r.c.n }) }}<template v-if="r.c.stale"> · Stale {{ r.c.stale }}</template>
                </span>
              </div>
              <div v-if="R === r.p.id" class="np-d">
                <div v-if="r.p.note" class="small muted">{{ r.p.note }}</div>
                <dl>
                  <dt>{{ t('network.col.location') }}</dt>
                  <dd>{{ r.p.location }}</dd>
                  <dt>{{ t('network.col.parent') }}</dt>
                  <dd>{{ r.p.parent || '—' }}</dd>
                  <dt>{{ t('network.col.since') }}</dt>
                  <dd>{{ r.since ? t('network.since', { time: se(oe(r.since)) }) : '—' }}</dd>
                </dl>
                <div class="row" style="gap: 6px">
                  <button type="button" class="btn btn-sm btn-primary" @click="V(r.p.id)">
                    <IconList class="ic ic-sm" aria-hidden="true" />{{ t('network.viewDevices', { n: r.c.n }) }}<IconChevronRight class="ic ic-sm" aria-hidden="true" />
                  </button>
                  <button type="button" class="btn btn-sm btn-ghost" @click="R = null">
                    <IconX class="ic ic-sm" aria-hidden="true" />{{ t('common.close') }}</button>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </section>
    </div>
    <BmsSkeleton v-else layout="diagram" />
  </div>
</template>
