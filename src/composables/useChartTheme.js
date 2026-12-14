import { computed } from 'vue'
import { useTheme } from './useTheme.js'
function mE(e, t) {
  return typeof document === 'undefined'
    ? t
    : getComputedStyle(document.documentElement).getPropertyValue(e).trim() || t
}
function useChartTheme() {
  const { theme: e } = useTheme()
  const t = computed(() => e.value === 'dark')
  const n = computed(() =>
    t.value ? mE('--color-brand-400', '#6da3d9') : mE('--color-brand-600', '#0070c0'),
  )
  return {
    base: computed(() => ({
      chart: {
        background: 'transparent',
        fontFamily: mE('--font-sans', 'sans-serif'),
        foreColor: t.value ? '#94a3b8' : '#64748b',
        toolbar: {
          show: false,
        },
        zoom: {
          enabled: false,
        },
        animations: {
          enabled: true,
          speed: 300,
        },
        parentHeightOffset: 0,
      },
      theme: {
        mode: t.value ? 'dark' : 'light',
      },
      grid: {
        borderColor: t.value ? '#334155' : '#e2e8f0',
        strokeDashArray: 0,
      },
      tooltip: {
        theme: t.value ? 'dark' : 'light',
      },
      legend: {
        show: false,
      },
      dataLabels: {
        enabled: false,
      },
    })),
    brand: n,
    dark: t,
  }
}
function resolveCssColor(e, t = '#0071C2') {
  const n = /^var\((--[\w-]+)\)$/.exec(e.trim())
  return n
    ? typeof document === 'undefined'
      ? t
      : getComputedStyle(document.documentElement).getPropertyValue(n[1]).trim() || t
    : e || t
}
export { resolveCssColor, useChartTheme }
