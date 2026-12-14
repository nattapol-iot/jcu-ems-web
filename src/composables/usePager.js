import { computed, ref, watch } from 'vue'
function usePager(e, t = {}) {
  const n = ref(1)
  const i = ref(t.size ?? 25)
  const a = computed(() => e.value.length)
  const o = computed(() => Math.max(1, Math.ceil(a.value / i.value)))
  watch(o, (e) => {
    if (n.value > e) n.value = e
  })
  if (t.resetOn) watch(t.resetOn, () => (n.value = 1))
  const s = computed(() => e.value.slice((n.value - 1) * i.value, n.value * i.value))
  const l = computed(() => ({
    page: n.value,
    pageSize: i.value,
    total: a.value,
  }))
  function u(e) {
    n.value = Math.min(Math.max(1, e), o.value)
  }
  function d(e) {
    const t = (n.value - 1) * i.value
    i.value = e
    n.value = Math.floor(t / e) + 1
  }
  return {
    page: n,
    pageSize: i,
    meta: l,
    paged: s,
    setPage: u,
    setSize: d,
  }
}
export { usePager }
