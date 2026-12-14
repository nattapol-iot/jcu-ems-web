import { ref } from 'vue'
import { defineStore } from 'pinia'
import { acOpsApi } from '../api/acOps.js'
import { Il as n } from '../lib/energy.js'
const useAcopsStore = defineStore('acops', () => {
  const t = ref(null)
  const i = ref(false)
  const a = ref(null)
  async function o() {
    i.value = true
    try {
      t.value = await acOpsApi.state()
      n(t.value.holidays.map((e) => e.date))
      a.value = null
    } catch (e) {
      a.value = e
    } finally {
      i.value = false
    }
  }
  return {
    state: t,
    loading: i,
    error: a,
    load: o,
  }
})
export { useAcopsStore }
