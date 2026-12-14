import { ApiError } from '../api/http.js'
import { fullName } from '../lib/format.js'
import { menuRows as _ } from '../lib/menu.js'
import { buildMenuTree } from '../lib/permission.js'
import { readAsDataUrl } from '../lib/signature.js'
import {
  C as t,
  S as n,
  T as r,
  _ as i,
  a,
  d as o,
  f as s,
  h as c,
  i as l,
  p as u,
  r as d,
  t as f,
  w as p,
  y as m,
} from './mockDb.js'
const y = new Map()
m('signature', y)
const b = new Map()
m('avatar', b)
async function x(e) {
  const t = await d.get(e.userId)
  const n = f.find((e) => e.positionCode === t.positionCode)?.deptCode === s
  return {
    user: {
      userId: t.userId,
      username: t.username,
      name: fullName(t),
      firstName: t.firstName,
      lastName: t.lastName,
      nickName: t.nickName,
      empId: t.empId,
      deptName: t.deptName,
      positionName: t.positionName,
      homePage: t.homePage,
      avatarUrl: b.get(e.userId) ?? null,
      signatureUrl: y.get(e.userId) ?? null,
    },
    menus: n ? buildMenuTree(_, '*', true) : buildMenuTree(_, e.permissions),
    adminDeptCode: s,
  }
}
function S(e) {
  const t = o.find((t) => t.username === e)
  return a.find((e) => e.userId === t?.userId)?.isActive ? t : void 0
}
function C() {
  const t = S(p()?.getItem(c))
  if (!t) throw new ApiError('UNAUTHORIZED', 'authentication required', 401)
  return t
}
const w = 2 << 20
const T = ['image/jpeg', 'image/png', 'image/webp']
const E = {
  async login(t) {
    const r = S(t.username.trim().toLowerCase())
    if (!r || !t.password) throw new ApiError('INVALID_LOGIN', 'invalid username or password', 401)
    const i = p()
    if (i?.getItem('jcu.mock.owner') !== r.username) n()
    i?.setItem(c, r.username)
    i?.setItem(u, r.username)
    return x(r)
  },
  async logout() {
    p()?.removeItem(c)
    p()?.removeItem(u)
    n()
    return i(void 0)
  },
  async me() {
    return x(C())
  },
  async updateProfile(e) {
    const n = C()
    const i = a.find((e) => e.userId === n.userId)
    const o = (e) => e.trim() || null
    Object.assign(i, {
      firstName: o(e.firstName),
      lastName: o(e.lastName),
      nickName: o(e.nickName),
      updateDate: r(),
      updateBy: n.userId,
    })
    t()
    return x(n)
  },
  async changePassword(t) {
    if ((C(), t.newPassword.length < 8))
      throw new ApiError('VALIDATION_ERROR', 'password must be at least 8 characters', 400, {
        newPassword: 'min=8',
      })
    if (l(t.newPassword))
      throw new ApiError('VALIDATION_ERROR', 'newPassword is invalid', 400, {
        newPassword: 'max=72',
      })
    if (!t.currentPassword) throw new ApiError('WRONG_PASSWORD', 'current password is incorrect', 400)
    return i(void 0)
  },
  async uploadAvatar(n) {
    const r = C()
    if (n.size > w || !T.includes(n.type))
      throw new ApiError('INVALID_IMAGE', 'only jpg, png or webp images up to 2MB are allowed', 400)
    b.set(r.userId, await readAsDataUrl(n))
    t()
    return x(r)
  },
  async removeAvatar() {
    const e = C()
    b.delete(e.userId)
    t()
    return x(e)
  },
  async uploadSignature(n) {
    const r = C()
    if (n.size > w || n.type !== 'image/png')
      throw new ApiError('INVALID_SIGNATURE', 'signature must be a png image up to 2MB', 400)
    y.set(r.userId, await readAsDataUrl(n))
    t()
    return x(r)
  },
  async removeSignature() {
    const e = C()
    y.delete(e.userId)
    t()
    return x(e)
  },
}
export { E as mockSessionApi }
