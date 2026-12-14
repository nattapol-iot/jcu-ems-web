import { ref } from 'vue'
import { APP_ID } from '../lib/env.js'
const n = `${APP_ID}:theme`
function r() {
  try {
    const e = localStorage.getItem(n)
    if (e === 'light' || e === 'dark') return e
  } catch {}
  return 'light'
}
const i = ref(r())
function a(e) {
  if (typeof document !== 'undefined') document.documentElement.classList.toggle('dark', e === 'dark')
}
a(i.value)
function useTheme() {
  function e(e) {
    i.value = e
    a(e)
    try {
      localStorage.setItem(n, e)
    } catch {}
  }
  return {
    theme: i,
    setTheme: e,
    toggle: () => e(i.value === 'dark' ? 'light' : 'dark'),
  }
}
export { useTheme }
