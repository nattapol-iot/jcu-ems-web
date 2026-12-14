import { ref } from 'vue'
import { errorMessage } from '../api/error.js'
import { ApiError } from '../api/http.js'
import { useI18n } from './useI18n.js'
import { useToast } from './useToast.js'
import { useAcopsStore } from '../stores/acops.js'
function useAcOpsEditor() {
  const { t: o } = useI18n()
  const s = useToast()
  const c = useAcopsStore()
  const l = ref(null)
  const u = ref(null)
  const d = ref('')
  const f = ref({})
  const p = ref(false)
  function m(e, t) {
    l.value = e
    u.value = t
    d.value = ''
    f.value = {}
  }
  function h() {
    l.value = null
    u.value = null
  }
  async function g(t) {
    if (l.value) {
      p.value = true
      try {
        await t(l.value, u.value)
        s.success(o('common.saved'))
        h()
        await c.load()
      } catch (t) {
        d.value = errorMessage(t)
        f.value = t instanceof ApiError ? (t.fields ?? {}) : {}
      } finally {
        p.value = false
      }
    }
  }
  async function _(e, t) {
    try {
      await e()
      if (t) s.success(t)
      await c.load()
    } catch (e) {
      s.error(errorMessage(e))
    }
  }
  return {
    form: l,
    origKey: u,
    err: d,
    fields: f,
    saving: p,
    open: m,
    close: h,
    save: g,
    run: _,
    bad: (e) => !!f.value[e],
  }
}
export { useAcOpsEditor }
