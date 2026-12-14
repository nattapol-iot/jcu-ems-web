import { ref } from 'vue'
const oo = ref(null)
function useConfirm() {
  function e(e) {
    oo.value?.resolve(false)
    return new Promise((t) => {
      oo.value = {
        message: e,
        resolve: t,
      }
    })
  }
  function t(e) {
    oo.value?.resolve(e)
    oo.value = null
  }
  return {
    pending: oo,
    confirm: e,
    answer: t,
  }
}
export { useConfirm }
