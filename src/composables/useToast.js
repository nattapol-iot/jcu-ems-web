import { ref } from 'vue'
const uo = 3200
const fo = 6000
const po = ref([])
let mo = 1
function ho(e) {
  po.value = po.value.filter((t) => t.id !== e)
}
function go(e, t) {
  const n = mo++
  const r = e === 'error' ? fo : uo
  po.value = [
    ...po.value,
    {
      id: n,
      kind: e,
      message: t,
      ms: r,
    },
  ].slice(-4)
  setTimeout(() => ho(n), r)
}
function useToast() {
  return {
    toasts: po,
    dismiss: ho,
    success: (e) => go('success', e),
    error: (e) => go('error', e),
    info: (e) => go('info', e),
  }
}
export { useToast }
