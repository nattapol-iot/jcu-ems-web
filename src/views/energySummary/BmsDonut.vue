<script setup>
import { computed } from 'vue'
import VueApexCharts from 'vue3-apexcharts'
import { resolveCssColor, useChartTheme } from '../../composables/useChartTheme.js'
import { q as b } from '../../lib/bms.js'
const props = defineProps({
  items: {},
  unit: {},
  size: {
    default: 180,
  },
  aria: {
    default: '',
  },
})
const { base, dark } = useChartTheme()
const s = computed(() => props.items.filter((e) => e.value > 0))
const c = computed(() => s.value.reduce((e, t) => e + t.value, 0))
const l = computed(() => ({
  ...base.value,
  chart: {
    ...base.value.chart,
    type: 'donut',
    sparkline: {
      enabled: true,
    },
    animations: {
      enabled: true,
      speed: 300,
    },
  },
  labels: s.value.map((e) => e.name),
  colors: s.value.map((e) => resolveCssColor(e.color)),
  stroke: {
    width: 2,
    colors: [dark.value ? '#111827' : '#ffffff'],
  },
  dataLabels: {
    enabled: false,
  },
  legend: {
    show: false,
  },
  plotOptions: {
    pie: {
      expandOnClick: false,
      donut: {
        size: '64%',
        labels: {
          show: true,
          name: {
            show: true,
            offsetY: 18,
            fontSize: '11px',
            color: dark.value ? '#94a3b8' : '#64748b',
          },
          value: {
            show: true,
            offsetY: -10,
            fontSize: '20px',
            fontWeight: 700,
            color: dark.value ? '#e5e7eb' : '#111827',
            formatter: (e) => b(+e, 0),
          },
          total: {
            show: true,
            showAlways: true,
            label: props.unit,
            fontSize: '11px',
            color: dark.value ? '#94a3b8' : '#64748b',
            formatter: () => b(c.value, 0),
          },
        },
      },
    },
  },
  tooltip: {
    ...base.value.tooltip,
    y: {
      formatter: (e) => `${b(e, 1)} ${props.unit} (${c.value ? b((e / c.value) * 100, 1) : 0}%)`,
    },
  },
  states: {
    hover: {
      filter: {
        type: 'lighten',
      },
    },
    active: {
      filter: {
        type: 'none',
      },
    },
  },
}))
</script>

<template>
  <div class="ed-donut" role="img" :aria-label="aria" :style="{ width: `${size}px`, height: `${size}px` }">
    <VueApexCharts
      :key="String(dark)"
      type="donut"
      :width="size"
      :height="size"
      :options="l"
      :series="s.map(e => e.value)"
    />
  </div>
</template>
