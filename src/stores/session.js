import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { createLazyApi } from '../api/error.js'
import { ApiError } from '../api/http.js'
import { APP_ID } from '../lib/env.js'
const Y = createLazyApi(
  () => import('../mock/sessionMockApi.js').then((e) => e.mockSessionApi),
  ['login', 'logout', 'me'],
)
const X = `${APP_ID}:sidebar-open-groups`
function ie() {
  try {
    const e = JSON.parse(sessionStorage.getItem(X) ?? '[]')
    return Array.isArray(e) ? e.filter((e) => typeof e == 'string') : []
  } catch {
    return []
  }
}
function ae(e) {
  try {
    if (e.size) {
      sessionStorage.setItem(X, JSON.stringify([...e]))
    } else sessionStorage.removeItem(X)
  } catch {}
}
const Z = ref(new Set(ie()))
function Q(e) {
  Z.value = e
  ae(e)
}
function $() {
  const e = (e) => Z.value.has(e)
  function t(e) {
    const t = new Set(Z.value)
    if (!t.delete(e)) t.add(e)
    Q(t)
  }
  function n(e) {
    if (!Z.value.has(e)) Q(new Set(Z.value).add(e))
  }
  function r() {
    Q(new Set())
  }
  return {
    isOpen: e,
    toggle: t,
    open: n,
    reset: r,
  }
}
const useSessionStore = defineStore('session', () => {
  const t = ref(null)
  const n = ref([])
  const r = ref('D001')
  const i = ref(false)
  const a = computed(() => t.value !== null)
  const o = computed(() => {
    const e = new Map()
    const t = (n) => {
      for (let r of n) (e.set(r.code, new Set(r.actions)), t(r.children))
    }
    t(n.value)
    return e
  })
  function s(e, t = 'view') {
    return o.value.get(e)?.has(t) ?? false
  }
  function c(e) {
    t.value = e?.user ?? null
    n.value = e?.menus ?? []
    if (e?.adminDeptCode) r.value = e.adminDeptCode
    i.value = true
  }
  async function l() {
    try {
      c(await Y.me())
    } catch (t) {
      c(null)
      if (!(t instanceof ApiError) || t.status !== 401) console.error(t)
    }
  }
  async function d(e) {
    const t = await Y.login(e)
    $().reset()
    c(t)
  }
  async function f(e) {
    c(await Y.login(e))
  }
  async function m() {
    try {
      await Y.logout()
    } finally {
      $().reset()
      c(null)
    }
  }
  async function h(e) {
    c(await Y.updateProfile(e))
  }
  async function g(e) {
    c(await Y.uploadAvatar(e))
  }
  async function _() {
    c(await Y.removeAvatar())
  }
  async function v(e) {
    c(await Y.uploadSignature(e))
  }
  async function y() {
    c(await Y.removeSignature())
  }
  return {
    user: t,
    menus: n,
    adminDeptCode: r,
    loaded: i,
    isLoggedIn: a,
    can: s,
    fetchMe: l,
    login: d,
    renew: f,
    logout: m,
    updateProfile: h,
    uploadAvatar: g,
    removeAvatar: _,
    uploadSignature: v,
    removeSignature: y,
    clear: () => c(null),
  }
})
export { $, Y, useSessionStore }
