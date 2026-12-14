import { ApiError, defineNamespace } from '../api/http.js'
const n = '00000000-0000-0000-0000-000000000000'
const r = 'D001'
const i = 'jcu.mock.session'
const a = 'jcu.mock.owner'
function o() {
  try {
    return window.sessionStorage
  } catch {
    return null
  }
}
const s = 'jcu.mock.data.'
const c = 'jcu.mock.version'
function l() {
  const e = o()
  if (!e || e.getItem(c) === '5') return
  const t = Array.from(
    {
      length: e.length,
    },
    (t, n) => e.key(n),
  ).filter((e) => !!e?.startsWith(s))
  for (let n of t) e.removeItem(n)
  e.setItem(c, '5')
}
l()
const u = []
function d(e) {
  u.push(e)
  const t = o()?.getItem(s + e.key)
  if (t)
    try {
      e.load(JSON.parse(t))
    } catch {}
}
function f(e, t) {
  const n = structuredClone(t)
  d({
    key: e,
    dump: () => t,
    load: (e) => t.splice(0, t.length, ...e),
    reset: () => t.splice(0, t.length, ...structuredClone(n)),
  })
}
function p(e, t) {
  const n = structuredClone([...t.entries()])
  const r = (e) => {
    t.clear()
    for (let [n, r] of e) t.set(n, r)
  }
  d({
    key: e,
    dump: () => [...t.entries()],
    load: (e) => r(e),
    reset: () => r(structuredClone(n)),
  })
}
function m(e, t, n, r) {
  d({
    key: e,
    dump: t,
    load: n,
    reset: r,
  })
}
const h = []
function g(e) {
  h.push(e)
}
function _() {
  const e = o()
  if (e)
    for (let t of u)
      try {
        e.setItem(s + t.key, JSON.stringify(t.dump()))
      } catch {}
}
function v() {
  const e = o()
  if (e) {
    const t = Array.from(
      {
        length: e.length,
      },
      (t, n) => e.key(n),
    ).filter((e) => !!e?.startsWith(s))
    for (let n of t) e.removeItem(n)
  }
  for (let e of u) e.reset()
  for (let e of h) e()
}
function y(e) {
  const n = Object.entries(e).map(([n, r]) =>
    typeof r == 'function'
      ? [
          n,
          (...n) => {
            const i = o()
            return i && !i.getItem('jcu.mock.session')
              ? Promise.reject(new ApiError('UNAUTHORIZED', 'authentication required', 401))
              : Promise.resolve(r.apply(e, n)).finally(_)
          },
        ]
      : [n, r],
  )
  return Object.fromEntries(n)
}
const b = 150
function x(e) {
  const t = e === void 0 ? e : structuredClone(e)
  return new Promise((e) => setTimeout(() => e(t), b))
}
function S() {
  return new Date().toISOString()
}
const C = '2026-01-01T00:00:00Z'
const w = Object.fromEntries(
  [
    'bms-overview',
    'floor-plan',
    'floor-plan-3d',
    'alarm-center',
    'equipment',
    'network',
    'hvac',
    'ac-zone',
    'ac-schedule',
    'ac-holiday',
    'ac-rotation',
    'ac-energy',
    'energy-summary',
    'energy-analysis',
    'power-meter',
    'consumption-group',
    'trend',
    'ac-group',
    'ac-zone-setting',
    'activity-log',
    'monitoring-setting',
  ].map((e) => [e, ['view']]),
)
const T = ['view', 'create', 'edit', 'delete']
const E = {
  ...w,
  hvac: ['view', 'edit'],
  'ac-zone': ['view', 'edit'],
  'alarm-center': ['view', 'edit'],
}
const D = [
  {
    userId: 'A0000000-0000-0000-0000-000000000001',
    username: 'admin',
    firstName: 'Administrator',
    lastName: null,
    positionCode: 'P001',
    empId: 'JCU-0001',
    permissions: '*',
  },
  {
    userId: 'A0000000-0000-0000-0000-000000000002',
    username: 'engineer',
    firstName: 'Ekachai',
    lastName: 'Srisuk',
    nickName: 'Ek',
    empId: 'JCU-0105',
    positionCode: 'P002',
    permissions: {
      ...E,
      'floor-plan': ['view', 'edit'],
      'consumption-group': ['view', 'edit'],
      'ac-schedule': T,
      'ac-holiday': T,
      'ac-rotation': ['view', 'create', 'edit'],
      'ac-group': ['view', 'create', 'edit'],
      'ac-zone-setting': ['view', 'create', 'edit'],
      'monitoring-setting': ['view', 'edit'],
      user: ['view', 'create', 'edit'],
      department: T,
      position: ['view'],
    },
  },
  {
    userId: 'A0000000-0000-0000-0000-000000000003',
    username: 'operator',
    firstName: 'Anan',
    lastName: 'Chaiyaphum',
    nickName: 'Nan',
    empId: 'JCU-0231',
    positionCode: 'P003',
    permissions: {
      ...E,
      department: ['view'],
    },
  },
  {
    userId: 'A0000000-0000-0000-0000-000000000004',
    username: 'viewer',
    firstName: 'Wanida',
    lastName: 'Thongdee',
    nickName: 'Da',
    empId: 'JCU-0318',
    positionCode: 'P004',
    permissions: {
      ...w,
    },
  },
  {
    userId: 'A0000000-0000-0000-0000-000000000005',
    username: 'somchai',
    firstName: 'Somchai',
    lastName: 'Kaewmanee',
    nickName: 'Chai',
    empId: 'JCU-0247',
    positionCode: 'P003',
    permissions: {
      ...E,
      department: ['view'],
    },
  },
  {
    userId: 'A0000000-0000-0000-0000-000000000006',
    username: 'pornthip',
    firstName: 'Pornthip',
    lastName: 'Saelim',
    nickName: 'Ploy',
    empId: 'JCU-0412',
    positionCode: 'P005',
    permissions: {
      ...w,
    },
  },
]
function O() {
  const e = o()?.getItem(i)
  return D.find((t) => t.username === e)?.userId ?? '00000000-0000-0000-0000-000000000000'
}
function k(e, t) {
  const n = t
    .filter((t) => t.startsWith(e))
    .map((t) => Number.parseInt(t.slice(e.length), 10))
    .filter((e) => Number.isInteger(e))
    .reduce((e, t) => Math.max(e, t), 0)
  return e + String(n + 1).padStart(3, '0')
}
function A(e, t) {
  return e === t
    ? 0
    : e === null
      ? -1
      : t === null
        ? 1
        : typeof e == 'string' && typeof t == 'string'
          ? e.localeCompare(t, 'en', {
              sensitivity: 'base',
            })
          : Number(e) - Number(t)
}
function j() {
  return new ApiError('NOT_FOUND', 'resource not found', 404)
}
function M() {
  return new ApiError('REFERENCE_CONFLICT', 'data is referenced by, or references, other data', 409)
}
function N() {
  return new ApiError('PROTECTED_RECORD', 'this record is protected and cannot be changed or deleted', 400)
}
function P(e) {
  const n = (t) => (e.view ? e.view(t) : t)
  const r = (t) => (e.normalizeKey ? e.normalizeKey(t) : t)
  function i(t) {
    const n = e.rows.find((n) => e.key(n) === r(t))
    if (!n) throw j()
    return n
  }
  function a(n, r) {
    if (!e.unique) return
    const i = e.unique(n)
    if (e.rows.some((t) => t !== r && e.unique(t) === i)) {
      const n = e.uniqueField
        ? {
            [e.uniqueField]: 'duplicate',
          }
        : void 0
      throw new ApiError('CONFLICT', 'resource already exists', 409, n)
    }
  }
  return {
    async list(r = {}) {
      const i = Math.max(1, r.page ?? 1)
      const a = Math.min(Math.max(1, r.pageSize ?? 25), 100)
      const o = r.q?.trim().toLowerCase() ?? ''
      const s = r.field ? [e.searchBy[r.field]] : Object.values(e.searchBy)
      if (s.some((e) => !e)) throw new ApiError('INVALID_SEARCH_FIELD', 'this column cannot be searched', 400)
      const c = e.rows.map(n)
      const l = o ? c.filter((e) => s.some((t) => t(e).some((e) => e?.toLowerCase().includes(o)))) : c
      if (r.sort) {
        const n = e.sortBy?.[r.sort]
        if (!n) throw new ApiError('INVALID_SORT', 'this column cannot be sorted', 400)
        const i = r.order === 'desc' ? -1 : 1
        l.sort((t, r) => i * A(n(t), n(r)) || e.key(t).localeCompare(e.key(r)))
      } else e.sort && l.sort(e.sort)
      return x({
        data: l.slice((i - 1) * a, i * a),
        meta: {
          page: i,
          pageSize: a,
          total: l.length,
        },
      })
    },
    async get(e) {
      return x(n(i(e)))
    },
    async create(r) {
      const i = e.create(r)
      const o = {
        ...i,
        createDate: S(),
        createBy: O(),
        updateDate: null,
        updateBy: null,
      }
      if (e.rows.some((t) => e.key(t) === e.key(o)))
        throw new ApiError('CONFLICT', 'resource already exists', 409)
      a(i)
      e.rows.push(o)
      return x(n(o))
    },
    async update(t, r) {
      const o = i(t)
      if (e.locked?.(o)) throw N()
      const s = e.update(r, o)
      a(s, o)
      Object.assign(o, s, {
        updateDate: S(),
        updateBy: O(),
      })
      return x(n(o))
    },
    async remove(n) {
      const r = i(n)
      if (e.locked?.(r)) throw N()
      const a = e.beforeDelete?.(r)
      if (a) throw new ApiError('REFERENCE_CONFLICT', a, 409)
      e.rows.splice(e.rows.indexOf(r), 1)
      return x(void 0)
    },
  }
}
const F = defineNamespace({
  departmentRows: () => L,
  mockDepartmentApi: () => R,
})
const I = {
  createDate: C,
  createBy: n,
  updateDate: null,
  updateBy: null,
}
const L = [
  {
    deptCode: 'D001',
    deptName: 'Administration',
    isActive: true,
    ...I,
  },
  {
    deptCode: 'D002',
    deptName: 'Facility & Utility',
    isActive: true,
    ...I,
  },
  {
    deptCode: 'D003',
    deptName: 'Production',
    isActive: true,
    ...I,
  },
  {
    deptCode: 'D004',
    deptName: 'Quality Assurance',
    isActive: true,
    ...I,
  },
]
const R = y(
  P({
    rows: L,
    key: (e) => e.deptCode,
    normalizeKey: (e) => e.trim().toUpperCase(),
    searchBy: {
      deptCode: (e) => [e.deptCode],
      deptName: (e) => [e.deptName],
    },
    sort: (e, t) => e.deptCode.localeCompare(t.deptCode),
    sortBy: {
      deptCode: (e) => e.deptCode,
      deptName: (e) => e.deptName,
      lastUpdate: (e) => e.updateDate ?? e.createDate,
      status: (e) => e.isActive,
    },
    locked: (e) => e.deptCode === r,
    create: (e) => ({
      deptCode: k(
        'D',
        L.map((e) => e.deptCode),
      ),
      deptName: e.deptName.trim(),
      isActive: e.isActive,
    }),
    update: (e, t) => ({
      deptCode: t.deptCode,
      deptName: e.deptName.trim(),
      isActive: e.isActive,
    }),
    beforeDelete: (e) =>
      Y.some((t) => t.deptCode === e.deptCode) ? 'data is referenced by, or references, other data' : null,
  }),
)
f('department', L)
const z = defineNamespace({
  mockUserApi: () => K,
  passwordTooLong: () => V,
  userRows: () => B,
})
const B = D.map((e) => ({
  userId: e.userId,
  username: e.username,
  firstName: e.firstName,
  lastName: e.lastName,
  nickName: e.nickName ?? null,
  empId: e.empId ?? null,
  positionCode: e.positionCode,
  positionName: null,
  deptCode: null,
  deptName: null,
  homePage: null,
  isActive: true,
  createDate: C,
  createBy: n,
  updateDate: null,
  updateBy: null,
}))
function V(e) {
  return new TextEncoder().encode(e).length > 72
}
function H(e) {
  if (e.length < 8)
    throw new ApiError('VALIDATION_ERROR', 'password must be at least 8 characters', 400, {
      password: 'min=8',
    })
  if (V(e))
    throw new ApiError('VALIDATION_ERROR', 'password is invalid', 400, {
      password: 'max=72',
    })
}
function U(e) {
  const n = (e) => e.trim() || null
  const r = e.positionCode.trim().toUpperCase()
  if (!r)
    throw new ApiError('VALIDATION_ERROR', 'positionCode is required', 400, {
      positionCode: 'required',
    })
  if (!Y.some((e) => e.positionCode === r)) throw M()
  return {
    firstName: n(e.firstName),
    lastName: n(e.lastName),
    nickName: n(e.nickName),
    empId: n(e.empId),
    positionCode: r,
    positionName: null,
    deptCode: null,
    deptName: null,
    homePage: n(e.homePage),
    isActive: e.isActive,
  }
}
const W = P({
  rows: B,
  key: (e) => e.userId,
  normalizeKey: (e) => e.toUpperCase(),
  searchBy: {
    username: (e) => [e.username],
    name: (e) => [`${e.firstName ?? ''} ${e.lastName ?? ''}`, e.nickName],
    empId: (e) => [e.empId],
    position: (e) => [e.positionName, e.positionCode, e.deptName],
  },
  unique: (e) => e.username,
  uniqueField: 'username',
  sort: (e, t) => e.username.localeCompare(t.username),
  sortBy: {
    username: (e) => e.username,
    name: (e) => `${e.firstName ?? ''}\u0000${e.lastName ?? ''}`,
    empId: (e) => e.empId,
    position: (e) => e.positionName,
    status: (e) => e.isActive,
  },
  locked: (e) => e.username === 'admin',
  create: (e) => ({
    userId: crypto.randomUUID().toUpperCase(),
    username: e.username.trim().toLowerCase(),
    ...U(e),
  }),
  update: (e, t) => ({
    userId: t.userId,
    username: t.username,
    ...U(e),
  }),
  view: (e) => {
    const t = Y.find((t) => t.positionCode === e.positionCode)
    return {
      ...e,
      positionName: t?.positionName ?? null,
      deptCode: t?.deptCode ?? null,
      deptName: L.find((e) => e.deptCode === t?.deptCode)?.deptName ?? null,
    }
  },
})
const G = (e) => e.toUpperCase() === O().toUpperCase()
const K = y({
  ...W,
  async create(e) {
    H(e.password)
    return W.create(e)
  },
  async update(e, n) {
    if (G(e) && !n.isActive)
      throw new ApiError('CANNOT_CHANGE_SELF', 'you cannot deactivate your own account', 400)
    return W.update(e, n)
  },
  async remove(e) {
    if (G(e)) throw new ApiError('CANNOT_DELETE_SELF', 'you cannot delete your own account', 400)
    return W.remove(e)
  },
  async resetPassword(e, t) {
    if ((await W.get(e)).username === 'admin') throw N()
    H(t)
    return x(void 0)
  },
})
f('user', B)
const q = defineNamespace({
  mockPositionApi: () => ee,
  positionRows: () => Y,
})
const J = {
  createDate: C,
  createBy: n,
  updateDate: null,
  updateBy: null,
}
const Y = [
  {
    positionCode: 'P001',
    positionName: 'Administrator',
    deptCode: 'D001',
    deptName: null,
    isActive: true,
    ...J,
  },
  {
    positionCode: 'P002',
    positionName: 'Utility Engineer',
    deptCode: 'D002',
    deptName: null,
    isActive: true,
    ...J,
  },
  {
    positionCode: 'P003',
    positionName: 'Operator',
    deptCode: 'D002',
    deptName: null,
    isActive: true,
    ...J,
  },
  {
    positionCode: 'P004',
    positionName: 'Production Supervisor',
    deptCode: 'D003',
    deptName: null,
    isActive: true,
    ...J,
  },
  {
    positionCode: 'P005',
    positionName: 'QA Officer',
    deptCode: 'D004',
    deptName: null,
    isActive: true,
    ...J,
  },
]
const X = (e) => e.trim().toUpperCase()
const Z = (e) => e.deptCode === r
function Q(e) {
  const t = X(e)
  if (!L.some((e) => e.deptCode === t)) throw M()
  return t
}
const $ = P({
  rows: Y,
  key: (e) => e.positionCode,
  normalizeKey: X,
  searchBy: {
    positionCode: (e) => [e.positionCode],
    positionName: (e) => [e.positionName],
    deptName: (e) => [e.deptName, e.deptCode],
  },
  sort: (e, t) => e.positionCode.localeCompare(t.positionCode),
  sortBy: {
    positionCode: (e) => e.positionCode,
    positionName: (e) => e.positionName,
    deptName: (e) => e.deptName,
    status: (e) => e.isActive,
  },
  create: (e) => ({
    positionCode: k(
      'P',
      Y.map((e) => e.positionCode),
    ),
    positionName: e.positionName.trim(),
    deptCode: Q(e.deptCode),
    deptName: null,
    isActive: e.isActive,
  }),
  update: (e, t) => {
    if (Z(t) && X(e.deptCode) !== 'D001') throw N()
    return {
      positionCode: t.positionCode,
      positionName: e.positionName.trim(),
      deptCode: Q(e.deptCode),
      deptName: null,
      isActive: e.isActive,
    }
  },
  view: (e) => ({
    ...e,
    deptName: L.find((t) => t.deptCode === e.deptCode)?.deptName ?? null,
  }),
  beforeDelete: (e) =>
    B.some((t) => t.positionCode === e.positionCode)
      ? 'data is referenced by, or references, other data'
      : null,
})
const ee = y({
  ...$,
  async remove(e) {
    const t = Y.find((t) => t.positionCode === X(e))
    if (t && Z(t)) throw N()
    return $.remove(e)
  },
})
f('position', Y)
export {
  B as a,
  C as m,
  D as d,
  F as c,
  K as r,
  L as s,
  O as u,
  P as l,
  S as T,
  V as i,
  Y as t,
  _ as C,
  a as p,
  f as b,
  g as v,
  i as h,
  m as x,
  n as g,
  o as w,
  p as y,
  q as n,
  r as f,
  v as S,
  x as _,
  y as E,
  z as o,
}
