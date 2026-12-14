<script>
var kE = new Map(),
  AE = (e) => e.key || e.aria || 'chart'
var ME = (e) =>
    String(e ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;'),
  NE = (e, t = 46) => Math.max(2, Math.floor((e - 70) / t))
function PE(e, t) {
  const { L: n } = t
  const r = [...new Set(e.series.map((e) => e.unit))].slice(0, 2)
  const i = (t) => e.series.findIndex((e) => e.unit === t)
  const a = kE.get(AE(e))
  const o = a ? Math.max(e.from, a.min) : e.from
  const s = a ? Math.min(e.to, a.max) : e.to
  const c = s - o
  const l = e.series.map((e) => resolveCssColor(e.color))
  const u = t.dark ? '#94a3b8' : '#64748b'
  const d = e.series.map((t, n) => {
    const a = r.includes(t.unit) ? t.unit : r[0]
    const o = i(a) === n
    const s = a === 'On/Off'
    return {
      seriesName: e.series[i(a)].name,
      show: o,
      opposite: r.indexOf(a) === 1,
      min: s ? 0 : void 0,
      max: s ? 1 : void 0,
      tickAmount: s ? 1 : 5,
      forceNiceScale: !s,
      labels: {
        formatter: (e) =>
          e == null || !Number.isFinite(e)
            ? ''
            : s
              ? e >= 0.5
                ? 'ON'
                : 'OFF'
              : Bt(e, Math.abs(e) >= 100 ? 0 : 1),
      },
    }
  })
  const f = []
  const p = e.gapPoints ?? e.series[0]?.points ?? []
  let m = null
  p.forEach((e, r) => {
    if ((e.v == null && m == null && (m = r), (e.v != null || r === p.length - 1) && m != null)) {
      const i = p[Math.max(0, m - 1)].t
      const a = p[Math.min(p.length - 1, (e.v, r))].t
      f.push({
        x: i,
        x2: a,
        fillColor: t.dark ? '#475569' : '#cbd5e1',
        opacity: 0.28,
        borderColor: 'transparent',
        label: {
          text: a - i > c / 12 ? n.noData : '',
          borderWidth: 0,
          orientation: 'horizontal',
          position: 'top',
          style: {
            background: 'transparent',
            color: u,
            fontSize: '11px',
          },
        },
      })
      m = null
    }
  })
  const h = (e.bands ?? []).map((e) => ({
    x: e.from,
    x2: e.to,
    fillColor: resolveCssColor('var(--st-warn)', '#c2410c'),
    opacity: 0.07,
    borderColor: 'transparent',
  }))
  const g = (e.thresholds ?? [])
    .filter((e) => r.includes(e.unit))
    .map((e) => {
      const t = resolveCssColor(
        e.kind === 'a' ? 'var(--st-alarm)' : 'var(--st-warn)',
        e.kind === 'a' ? '#dc2626' : '#c2410c',
      )
      return {
        y: e.v,
        yAxisIndex: i(e.unit),
        borderColor: t,
        strokeDashArray: 5,
        label: {
          text: `${e.label} ${Bt(e.v, 1)}`,
          borderColor: t,
          position: 'right',
          textAnchor: 'end',
          style: {
            background: t,
            color: '#fff',
            fontSize: '10px',
            fontWeight: 600,
            padding: {
              left: 4,
              right: 4,
              top: 1,
              bottom: 1,
            },
          },
        },
      }
    })
  const _ = !!e.area
  return {
    type: _ ? 'area' : 'line',
    height: t.height,
    units: r,
    series: e.series.map((e) => ({
      name: e.name,
      data: e.points.map((e) => [e.t, e.v]),
    })),
    options: {
      chart: {
        id: AE(e),
        zoom: {
          enabled: e.zoom !== false,
          type: 'x',
          autoScaleYaxis: false,
        },
        toolbar: {
          show: e.zoom !== false,
          autoSelected: 'zoom',
          tools: {
            download: false,
            selection: false,
            zoom: true,
            zoomin: true,
            zoomout: true,
            pan: false,
            reset: true,
          },
        },
        events: {
          zoomed: (t, n) => {
            const r = n?.xaxis?.min
            const i = n?.xaxis?.max
            if (r == null || i == null || (r <= e.from && i >= e.to)) {
              kE.delete(AE(e))
            } else
              kE.set(AE(e), {
                min: r,
                max: i,
              })
          },
        },
      },
      colors: l,
      stroke: {
        width: e.series.map((e) => (e.unit === 'On/Off' ? 1.5 : 2.2)),
        curve: e.series.map((e) => (e.step ? 'stepline' : 'straight')),
        dashArray: e.series.map((e) => (e.dash ? 5 : 0)),
      },
      fill: _
        ? {
            type: e.series.map((e) => (e.dash || e.unit === 'On/Off' ? 'solid' : 'gradient')),
            opacity: e.series.map((e) => (e.dash || e.unit === 'On/Off' ? 0 : 1)),
            gradient: {
              shadeIntensity: 0,
              opacityFrom: 0.28,
              opacityTo: 0.02,
              stops: [0, 95],
            },
          }
        : {
            type: 'solid',
          },
      markers: {
        size: 0,
        hover: {
          size: 4,
        },
      },
      xaxis: {
        type: 'datetime',
        min: o,
        max: s,
        labels: {
          datetimeUTC: false,
          hideOverlappingLabels: true,
          formatter: (e, t) => {
            const n = t ?? +e
            const r = cn(n)
            return c <= 2.2 * 86400000 ? (r.h === 0 && r.mi === 0 ? an(n) : vn(n)) : an(n)
          },
        },
        tooltip: {
          enabled: false,
        },
        axisBorder: {
          show: true,
        },
      },
      yaxis: d,
      annotations: {
        xaxis: [...h, ...f],
        yaxis: g,
      },
      tooltip: {
        shared: true,
        intersect: false,
        x: {
          formatter: (e) => Yt(e),
        },
        y: {
          formatter: (t, r) => {
            const i = e.series[r?.seriesIndex ?? 0]
            return t == null || !i
              ? n.noData
              : i.unit === 'On/Off'
                ? t
                  ? 'ON'
                  : 'OFF'
                : `${Bt(t, i.digits ?? 1)} ${i.unit}`
          },
        },
      },
      legend: {
        show: false,
      },
      grid: {
        padding: {
          left: 6,
          right: r.length > 1 ? 6 : 12,
        },
      },
      noData: {
        text: n.noData,
      },
    },
  }
}
var FE = (e, t) =>
  e === 'estimated'
    ? t
      ? '#7aa7d6'
      : '#93c5fd'
    : e === 'reset'
      ? resolveCssColor('var(--st-stale)', '#7c3aed')
      : e === 'partial'
        ? t
          ? '#5b8fc7'
          : '#60a5fa'
        : resolveCssColor('var(--ch-1)', '#0071C2')
function IE(e, t) {
  const { L: n } = t
  const r = e.bars.length
  const i = resolveCssColor('var(--st-unknown)', '#64748b')
  const a = Math.max(1, Math.ceil(r / NE(t.width, 34)))
  const o = [
    {
      name: e.seriesLabel || n.value,
      type: 'column',
      data: e.bars.map((e) => e.value),
    },
  ]
  if (e.compare?.length)
    o.push({
      name: e.compareLabel || n.compare,
      type: 'line',
      data: e.compare.map((e) => e?.value ?? null),
    })
  const s = (t) => (t == null ? '—' : `${Bt(t, 1)} ${e.unit}`)
  return {
    type: 'bar',
    height: t.height,
    units: [e.unit],
    series: o,
    options: {
      chart: {
        stacked: false,
      },
      colors: [({ dataPointIndex: n }) => FE(e.bars[n]?.kind, t.dark), '#f97316'],
      plotOptions: {
        bar: {
          columnWidth: r > 40 ? '82%' : '64%',
          borderRadius: 3,
          borderRadiusApplication: 'end',
        },
      },
      stroke: {
        width: e.compare?.length ? [0, 2] : [0],
        dashArray: [0, 4],
        curve: 'straight',
      },
      markers: {
        size: e.compare?.length ? [0, 3] : 0,
        strokeWidth: 0,
        hover: {
          size: 5,
        },
      },
      xaxis: {
        type: 'category',
        categories: e.bars.map((e) => e.label),
        labels: {
          rotate: 0,
          hideOverlappingLabels: true,
          formatter: (e) => e,
          style: {
            fontSize: '11px',
          },
        },
        tickAmount: r > 12 ? Math.ceil(r / a) : void 0,
        tooltip: {
          enabled: false,
        },
      },
      yaxis: {
        forceNiceScale: true,
        min: 0,
        labels: {
          formatter: (e) => Bt(e, Math.abs(e) >= 100 ? 0 : 1),
        },
      },
      annotations: {
        points: e.bars
          .map((e, t) => ({
            b: e,
            i: t,
          }))
          .filter(({ b: e }) => e.value == null && e.kind !== 'future')
          .map(({ b: e }) => ({
            x: e.label,
            y: 0,
            marker: {
              size: 0,
            },
            label: {
              text: '×',
              borderWidth: 0,
              offsetY: 2,
              style: {
                background: 'transparent',
                color: i,
                fontSize: '14px',
                fontWeight: 700,
              },
            },
          })),
      },
      tooltip: {
        shared: true,
        intersect: false,
        custom: ({ dataPointIndex: t }) => {
          const r = e.bars[t]
          if (!r) return ''
          const i = e.compare?.[t]
          return `<div class="ax-tip"><div class="muted">${ME(r.title || r.label)}</div><div>${ME(e.seriesLabel || n.value)}: <b class="mono">${ME(s(r.value))}</b></div>${r.kind && r.kind !== 'measured' && n.kind[r.kind] ? `<div class="small">${ME(n.kind[r.kind])}</div>` : ''}${r.note ? `<div class="muted small">${ME(r.note)}</div>` : ''}${i ? `<div>${ME(e.compareLabel || n.compare)}: <b class="mono">${ME(s(i.value))}</b></div>` : ''}</div>`
        },
      },
      legend: {
        show: false,
      },
      noData: {
        text: n.noData,
      },
    },
  }
}
function LE(e, t) {
  const { L: n } = t
  const r = e.cats.length
  const i = e.digits ?? 1
  const a = Math.max(1, Math.ceil(r / NE(t.width, 36)))
  const o = e.series.map((t) => ({
    name: t.name,
    type: 'column',
    data: t.values.map((t, n) => (e.cats[n]?.fut ? null : t)),
  }))
  if (e.line)
    o.push({
      name: e.line.name,
      type: 'line',
      data: e.line.values,
    })
  const s = [
    ...e.series.map((e) => resolveCssColor(e.color)),
    ...(e.line ? [resolveCssColor(e.line.color)] : []),
  ]
  const c = (t) => e.series.reduce((e, n) => e + (n.values[t] ?? 0), 0)
  const l = resolveCssColor('var(--st-warn)', '#c2410c')
  const u = []
  e.cats.forEach((e, t) => {
    if (!e.band) return
    const n = u[u.length - 1]
    if (n && n._end === t - 1) {
      n.x2 = e.label
      n._end = t
    } else
      u.push({
        x: e.label,
        x2: e.label,
        fillColor: l,
        opacity: 0.08,
        borderColor: 'transparent',
        _end: t,
      })
  })
  u.forEach((e) => delete e._end)
  if (e.nowIdx != null && e.cats[e.nowIdx])
    u.push({
      x: e.cats[e.nowIdx].label,
      borderColor: resolveCssColor('var(--accent)', '#0071C2'),
      strokeDashArray: 3,
      label: {
        text: '',
      },
    })
  const d = e.cats
    .map((e, t) => ({
      c: e,
      i: t,
    }))
    .filter(({ c: e, i: t }) => e.est && c(t) > 0)
    .map(({ c: e, i: t }) => ({
      x: e.label,
      y: c(t),
      marker: {
        size: 0,
      },
      label: {
        text: '*',
        borderWidth: 0,
        offsetY: 4,
        style: {
          background: 'transparent',
          color: l,
          fontSize: '14px',
          fontWeight: 700,
        },
      },
    }))
  return {
    type: 'bar',
    height: t.height,
    units: [e.unit],
    series: o,
    options: {
      chart: {
        stacked: true,
        stackOnlyBar: true,
      },
      colors: s,
      plotOptions: {
        bar: {
          columnWidth: r > 40 ? '86%' : '66%',
          borderRadius: 3,
          borderRadiusApplication: 'end',
          borderRadiusWhenStacked: 'last',
        },
      },
      stroke: {
        width: o.map((e) => (e.type === 'line' ? 2 : 0)),
        dashArray: o.map((e) => (e.type === 'line' ? 4 : 0)),
        curve: 'straight',
      },
      markers: {
        size: 0,
        hover: {
          size: 4,
        },
      },
      xaxis: {
        type: 'category',
        categories: e.cats.map((e) => e.label),
        tickAmount: r > 14 ? Math.ceil(r / a) : void 0,
        labels: {
          rotate: 0,
          hideOverlappingLabels: true,
          style: {
            fontSize: '11px',
          },
        },
        tooltip: {
          enabled: false,
        },
      },
      yaxis: {
        min: 0,
        forceNiceScale: true,
        labels: {
          formatter: (e) => Bt(e, Math.abs(e) >= 100 ? 0 : 1),
        },
      },
      annotations: {
        xaxis: u,
        points: d,
      },
      tooltip: {
        shared: true,
        intersect: false,
        custom: ({ dataPointIndex: t }) => {
          const r = e.cats[t]
          if (!r) return ''
          const a = c(t)
          const o = e.series
            .filter((e) => (e.values[t] ?? 0) > 0)
            .map(
              (e) =>
                `<div class="tip-row"><span class="sw" style="background:${resolveCssColor(e.color)}"></span><span class="grow">${ME(e.name)}</span><b class="mono">${Bt(e.values[t], i)}</b><span class="muted mono">${a ? Math.round((e.values[t] / a) * 100) : 0}%</span></div>`,
            )
            .join('')
          const s = e.line?.values[t]
          return `<div class="ax-tip"><div class="muted">${ME(r.title || r.label)}${r.band ? ` · <b style="color:${l}">${ME(e.bandLabel || 'On-peak')}</b>` : ''}</div>${o}<div class="tip-row tot"><span class="grow">${ME(n.total)}</span><b class="mono">${Bt(a, i)} ${ME(e.unit)}</b></div>${e.line && s != null ? `<div class="tip-row"><span class="sw dash" style="border-color:${resolveCssColor(e.line.color)}"></span><span class="grow">${ME(e.line.name)}</span><b class="mono">${Bt(s, i)}</b></div>` : ''}${r.est ? `<div class="small" style="color:${l}">${ME(n.estimatedNote)}</div>` : ''}${r.fut ? `<div class="small muted">${ME(n.futureNote)}</div>` : ''}</div>`
        },
      },
      legend: {
        show: false,
      },
      noData: {
        text: n.noData,
      },
    },
  }
}
function RE(e, t) {
  const { L: n } = t
  const r = e.values.flat().filter((e) => e != null)
  const i = Math.max(1e-9, ...r)
  const a = Math.min(...r, i)
  const o = resolveCssColor(e.color || 'var(--ch-1)')
  const s = Math.max(9, Math.min(15, ((t.width - 70) / Math.max(1, e.cols.length)) * 0.55))
  const c = Math.round(e.rows.length * s + 48)
  const l = t.dark ? '#334155' : '#e2e8f0'
  const u = e.rows.map((e, t) => t).reverse()
  const d = Array.from(
    {
      length: 6,
    },
    (e, n) => {
      const r = a + ((i - a) * n) / 6
      const s = a + ((i - a) * (n + 1)) / 6
      return {
        from: n === 0 ? r - 1e-9 : r,
        to: s + (n === 5 ? 1e-9 : 0),
        color: zE(o, t.dark ? '#0f172a' : '#ffffff', 0.12 + (0.88 * (n + 1)) / 6),
      }
    },
  )
  return {
    type: 'heatmap',
    height: c,
    units: [],
    series: u.map((t) => ({
      name: e.rows[t].label,
      data: e.cols.map((n, r) => ({
        x: n,
        y: e.values[t][r] ?? -1,
      })),
    })),
    options: {
      dataLabels: {
        enabled: false,
      },
      stroke: {
        width: 1,
        colors: [t.dark ? '#0b1220' : '#ffffff'],
      },
      plotOptions: {
        heatmap: {
          radius: 2,
          enableShades: false,
          useFillColorAsStroke: false,
          colorScale: {
            ranges: [
              {
                from: -2,
                to: -0.5,
                color: l,
                name: n.noData,
              },
              ...d,
            ],
          },
        },
      },
      xaxis: {
        type: 'category',
        position: 'top',
        labels: {
          rotate: 0,
          hideOverlappingLabels: true,
          style: {
            fontSize: '10px',
          },
        },
        axisTicks: {
          show: false,
        },
        tooltip: {
          enabled: false,
        },
      },
      yaxis: {
        labels: {
          style: {
            fontSize: '10px',
          },
        },
      },
      tooltip: {
        custom: ({ seriesIndex: t, dataPointIndex: r }) => {
          const i = u[t]
          const a = e.values[i]?.[r]
          return `<div class="ax-tip"><div class="muted">${ME(e.rows[i].title || e.rows[i].label)} · ${ME(e.cols[r])}:00</div><b class="mono">${a == null ? ME(n.noData) : `${Bt(a, 1)} ${ME(e.unit)}`}</b>${e.mark?.(i, r) ? ` <span style="color:${resolveCssColor('var(--st-warn)', '#c2410c')}">${ME(e.markLabel || 'On-peak')}</span>` : ''}</div>`
        },
      },
      legend: {
        show: false,
      },
      grid: {
        padding: {
          top: 0,
          right: 4,
        },
      },
    },
  }
}
function zE(e, t, n) {
  const r = (e) => {
    const t = /^#?([0-9a-f]{6})$/i.exec(e.trim())
    if (!t) return [0, 113, 194]
    const n = parseInt(t[1], 16)
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
  }
  const i = r(e)
  const a = r(t)
  return (
    '#' +
    i
      .map((e, t) =>
        Math.round(e * n + a[t] * (1 - n))
          .toString(16)
          .padStart(2, '0'),
      )
      .join('')
  )
}
function BE(e, t) {
  return e.kind === 'bar' ? IE(e, t) : e.kind === 'stack' ? LE(e, t) : e.kind === 'heat' ? RE(e, t) : PE(e, t)
}
</script>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import VueApexCharts from 'vue3-apexcharts'
import BmsSkeleton from './BmsSkeleton.vue'
import { resolveCssColor, useChartTheme } from '../../composables/useChartTheme.js'
import { useI18n } from '../../composables/useI18n.js'
import { H as an, N as cn, W as vn, fe as Yt, q as Bt } from '../../lib/bms.js'
const props = defineProps({
  spec: {},
  height: {
    default: 220,
  },
  fill: {
    type: Boolean,
    default: false,
  },
})
const { t } = useI18n()
const { base, dark } = useChartTheme()
const el = ref()
const s = ref(0)
const c = ref(0)
const l = computed(() => ({
  noData: t('chart.noData'),
  value: t('chart.value'),
  compare: t('chart.compare'),
  total: t('chart.total'),
  estimatedNote: t('chart.estimatedNote'),
  futureNote: t('chart.futureNote'),
  zoomIn: t('chart.zoomIn'),
  zoomOut: t('chart.zoomOut'),
  zoomReset: t('chart.zoomReset'),
  panLeft: t('chart.panLeft'),
  panRight: t('chart.panRight'),
  kind: {
    estimated: t('energyText.kind.estimated'),
    reset: t('energyText.kind.reset'),
    missing: t('energyText.kind.missing'),
    partial: t('energyText.kind.partial'),
  },
}))
const u = (e) => !!e && typeof e == 'object' && !Array.isArray(e)
function d(e, t_) {
  const n = {
    ...e,
  }
  for (let [e, r] of Object.entries(t_)) n[e] = u(r) && u(n[e]) ? d(n[e], r) : r
  return n
}
const f = computed(() => Math.max(280, Math.round(s.value / 40) * 40))
const p = computed(() => {
  if (!props.fill || !c.value) return props.height
  const e = props.spec.kind === 'heat' ? 0 : 18
  return Math.max(props.height, Math.floor((c.value - e) / 10) * 10)
})
const m = computed(() =>
  s.value
    ? BE(props.spec, {
        L: l.value,
        dark: dark.value,
        height: p.value,
        width: f.value,
      })
    : null,
)
const h = computed(() => {
  const e = m.value
  return e
    ? d(
        d(base.value, {
          chart: {
            animations: {
              enabled: true,
              speed: 250,
              dynamicAnimation: {
                enabled: false,
              },
            },
            redrawOnParentResize: true,
          },
          states: {
            active: {
              filter: {
                type: 'none',
              },
            },
          },
        }),
        e.options,
      )
    : null
})
let g = null
onMounted(() => {
  const e = () => {
    s.value = el.value?.clientWidth ?? 0
    if (props.fill) c.value = el.value?.clientHeight ?? 0
  }
  e()
  g = new ResizeObserver(e)
  if (el.value) g.observe(el.value)
})
onBeforeUnmount(() => g?.disconnect())
</script>

<template>
  <div
    ref="el"
    class="chart-box ax-box"
    :class="{ &quot;ax-fill&quot;: fill }"
    role="img"
    :aria-label="spec.aria"
    :style="fill ? { minHeight: `${height}px` } : { minHeight: `${m?.height ?? height}px` }"
  >
    <div v-if="m?.units.length" class="ax-units" aria-hidden="true">
      <span>{{ m.units[0] }}</span>
      <span v-if="m.units[1]">{{ m.units[1] }}</span>
    </div>
    <BmsSkeleton v-if="!m || !h" layout="chart" bare :height="p" />
    <VueApexCharts
      v-if="m &amp;&amp; h"
      :key="`${m.type}:${spec.key ?? ''}:${dark}`"
      :type="m.type"
      :height="m.height"
      :options="h"
      :series="m.series"
    />
  </div>
</template>
