import axios from 'axios'
import { withBase } from '../lib/env.js'
const t = Object.defineProperty
const defineNamespace = (e, n) => {
  const r = {}
  for (var i in e)
    t(r, i, {
      get: e[i],
      enumerable: true,
    })
  if (!n)
    t(r, Symbol.toStringTag, {
      value: 'Module',
    })
  return r
}
const ApiError = class extends Error {
  code
  status
  fields
  constructor(e, t, n, r) {
    super(t)
    this.name = 'ApiError'
    this.code = e
    this.status = n
    this.fields = r
  }
}
const nr = axios.create({
  baseURL: withBase('/api/v1'),
  timeout: 15000,
  withCredentials: true,
})
let rr = null
let ir = null
function onSessionExpired(e) {
  rr = e
}
function onSessionRecover(e) {
  ir = e
}
async function recoverSession() {
  return ir && (await ir()) ? true : (rr?.(), false)
}
function cr(e) {
  const t = e?.url ?? ''
  return t === '/auth/login' || t === '/auth/logout' || (t === '/auth/me' && (e?.method ?? 'get') === 'get')
}
const lr = new WeakSet()
nr.interceptors.response.use(
  (e) => e,
  async (e) => {
    const t = e.response?.status
    const n = e.response?.data?.error
    const r = e.config
    return t === 401 && r && !cr(r) && !lr.has(r) && (await recoverSession())
      ? (lr.add(r), nr(r))
      : Promise.reject(
          new ApiError(
            n?.code ?? (t ? 'HTTP_ERROR' : 'NETWORK_ERROR'),
            n?.message ?? e.message,
            t,
            n?.fields,
          ),
        )
  },
)
export { ApiError, defineNamespace, onSessionExpired, onSessionRecover, recoverSession }
