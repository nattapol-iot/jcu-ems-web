import { ref } from 'vue'
const Ir = ref(false)
let Lr = null
let Rr = null
function zr() {
  Lr ??= new Promise((e) => {
    Ir.value = true
    Rr = (t) => {
      Ir.value = false
      Lr = null
      Rr = null
      e(t)
    }
  })
  return Lr
}
function useSessionExpiry() {
  return {
    open: Ir,
    request: zr,
    resume: () => Rr?.(true),
    giveUp: () => Rr?.(false),
  }
}
export { useSessionExpiry }
