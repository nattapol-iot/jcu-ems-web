<script setup>
import { computed } from 'vue'
import VueApexCharts from 'vue3-apexcharts'
import { resolveCssColor, useChartTheme } from '../../composables/useChartTheme.js'
import { q as T } from '../../lib/bms.js'
const props = defineProps({
  bars: {},
  unit: {
    default: 'kWh',
  },
  height: {
    default: 50,
  },
})
const { base, dark } = useChartTheme()
const a = computed(() => {
  const e = resolveCssColor('var(--ch-1)', '#0071C2')
  const t = dark.value ? '#5b8fc7' : '#93c5fd'
  return {
    ...base.value,
    chart: {
      ...base.value.chart,
      type: 'bar',
      sparkline: {
        enabled: true,
      },
      animations: {
        enabled: true,
        speed: 400,
      },
    },
    colors: [
      ({ dataPointIndex }) =>
        ['estimated', 'missing', 'reset', 'partial'].includes(props.bars[dataPointIndex]?.kind ?? '') ? t : e,
    ],
    plotOptions: {
      bar: {
        columnWidth: '72%',
        borderRadius: 2,
        borderRadiusApplication: 'end',
      },
    },
    xaxis: {
      categories: props.bars.map((e) => e.label),
      crosshairs: {
        show: false,
      },
      labels: {
        show: false,
      },
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
    },
    yaxis: {
      min: 0,
      show: false,
      labels: {
        show: false,
      },
    },
    grid: {
      show: false,
      padding: {
        left: 0,
        right: 0,
        top: 2,
        bottom: 0,
      },
    },
    tooltip: {
      ...base.value.tooltip,
      x: {
        show: true,
        formatter: (e, t) => `${props.bars[t?.dataPointIndex ?? 0]?.label ?? ''}:00`,
      },
      y: {
        title: {
          formatter: () => '',
        },
        formatter: (e) => (e == null ? '—' : `${T(e, 0)} ${props.unit}`),
      },
      marker: {
        show: false,
      },
    },
    states: {
      hover: {
        filter: {
          type: 'darken',
        },
      },
      active: {
        filter: {
          type: 'none',
        },
      },
    },
  }
})
</script>

<template>
  <div class="ax-spark" @click.stop="">
    <VueApexCharts
      :key="String(dark)"
      type="bar"
      :height="height"
      :options="a"
      :series="[{ name: unit, data: bars.map(e => e.value) }]"
    />
  </div>
</template>
