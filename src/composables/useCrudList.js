import { reactive, ref, shallowRef } from 'vue'
import { errorMessage } from '../api/error.js'
import { useFormError } from './useFormError.js'
import { useToast } from './useToast.js'
import { translate } from '../i18n/index.js'
import { buildExportTable, downloadExport } from '../lib/export.js'
async function E(e, t = {}) {
  const n = []
  for (let r = 1; ; r++) {
    const i = await e.list({
      ...t,
      page: r,
      pageSize: 100,
    })
    if ((n.push(...i.data), i.data.length < 100 || n.length >= i.meta.total)) break
  }
  return n
}
function useCrudList(e, r = 25) {
  const a = shallowRef([])
  const s = ref({
    page: 1,
    pageSize: r,
    total: 0,
  })
  const c = reactive({
    q: '',
    field: '',
  })
  const l = ref(null)
  const u = ref(false)
  const d = ref(false)
  const { message: f, retryable: p, set: m, clear: h } = useFormError()
  const x = useToast()
  function S() {
    const e = c.q.trim()
    return {
      q: e || void 0,
      field: e && c.field ? c.field : void 0,
      sort: l.value?.key,
      order: l.value?.order,
    }
  }
  async function C(t = s.value.page) {
    u.value = true
    h()
    try {
      const n = await e.list({
        ...S(),
        page: t,
        pageSize: s.value.pageSize,
      })
      if (n.data.length === 0 && t > 1) return C(t - 1)
      a.value = n.data
      s.value = n.meta
    } catch (e) {
      m(e)
    } finally {
      u.value = false
    }
  }
  function w(e) {
    s.value = {
      ...s.value,
      pageSize: e,
    }
    return C(1)
  }
  function T(e) {
    const t = l.value?.key === e ? l.value.order : null
    l.value =
      t === null
        ? {
            key: e,
            order: 'asc',
          }
        : t === 'asc'
          ? {
              key: e,
              order: 'desc',
            }
          : null
    return C(1)
  }
  async function D(t, n, r) {
    d.value = true
    h()
    try {
      const i = await E(e, S())
      downloadExport(buildExportTable(r, t, i), n)
    } catch (e) {
      m(e, {
        retry: false,
      })
    } finally {
      d.value = false
    }
  }
  async function O(t) {
    if (e.remove)
      try {
        await e.remove(t)
        x.success(translate('common.deleted'))
        await C()
      } catch (e) {
        x.error(errorMessage(e))
      }
  }
  return {
    items: a,
    meta: s,
    query: c,
    sort: l,
    loading: u,
    exporting: d,
    error: f,
    retryable: p,
    setError: m,
    clearError: h,
    load: C,
    search: () => C(1),
    setPageSize: w,
    toggleSort: T,
    exportAll: D,
    remove: O,
  }
}
export { E, useCrudList }
