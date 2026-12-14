import { ref } from 'vue'
import { useFormError } from './useFormError.js'
import { useToast } from './useToast.js'
import { translate } from '../i18n/index.js'
function useCrudForm(e, t) {
  const n = ref(false)
  const i = ref(null)
  const o = ref(t.empty())
  const s = ref(false)
  const c = ref(false)
  const { message: l, fieldErrors: u, retryable: d, set: f, clear: p } = useFormError()
  const m = useToast()
  function h() {
    i.value = null
    o.value = t.empty()
    p()
    n.value = true
  }
  async function g(r) {
    i.value = r
    o.value = t.empty()
    p()
    n.value = true
    s.value = true
    try {
      o.value = t.toInput(await e.get(r))
    } catch (e) {
      f(e, {
        retry: false,
      })
    } finally {
      s.value = false
    }
  }
  async function _() {
    c.value = true
    p()
    try {
      if (i.value === null) {
        await e.create(o.value)
      } else await e.update(i.value, o.value)
      n.value = false
      m.success(translate('common.saved'))
      return true
    } catch (e) {
      f(e)
      return false
    } finally {
      c.value = false
    }
  }
  return {
    open: n,
    editingKey: i,
    form: o,
    loading: s,
    saving: c,
    error: l,
    fieldErrors: u,
    retryable: d,
    openCreate: h,
    openEdit: g,
    save: _,
  }
}
export { useCrudForm }
