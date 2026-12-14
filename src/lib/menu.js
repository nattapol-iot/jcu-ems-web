import { ApiError } from '../api/http.js'
import { actionsFor } from './permission.js'
import {
  E as t,
  _ as n,
  a as r,
  b as i,
  d as a,
  f as o,
  g as s,
  l as c,
  m as l,
  s as u,
  t as d,
  u as f,
} from '../mock/mockDb.js'
const m = [
  {
    code: 'monitoring',
    label: 'Monitoring',
    icon: 'monitor',
    children: [
      {
        code: 'bms-overview',
        label: 'Overview',
        path: '/monitoring/overview',
        icon: 'gauge',
      },
      {
        code: 'floor-plan',
        label: 'Factory plan 2D',
        path: '/monitoring/floor-plan',
        icon: 'map',
      },
      {
        code: 'floor-plan-3d',
        label: 'Factory plan 3D',
        path: '/monitoring/floor-plan-3d',
        icon: 'cube',
      },
      {
        code: 'alarm-center',
        label: 'Alarm Center',
        path: '/monitoring/alarm-center',
        icon: 'bell',
      },
      {
        code: 'equipment',
        label: 'Devices',
        path: '/monitoring/equipment',
        icon: 'equipment',
      },
      {
        code: 'network',
        label: 'Communication',
        path: '/monitoring/network',
        icon: 'network',
      },
    ],
  },
  {
    code: 'air-conditioner',
    label: 'Air Conditioner',
    icon: 'snowflake',
    children: [
      {
        code: 'hvac',
        label: 'A/C monitor',
        path: '/air-conditioner/ac-monitor',
        icon: 'snowflake',
      },
      {
        code: 'ac-zone',
        label: 'Zone control',
        path: '/air-conditioner/zone-control',
        icon: 'layers',
      },
      {
        code: 'ac-schedule',
        label: 'A/C schedule',
        path: '/air-conditioner/schedule',
        icon: 'clock',
      },
      {
        code: 'ac-holiday',
        label: 'Holiday calendar',
        path: '/air-conditioner/holiday',
        icon: 'calendar',
      },
      {
        code: 'ac-rotation',
        label: 'Rotation setting',
        path: '/air-conditioner/rotation',
        icon: 'rotate',
      },
      {
        code: 'ac-energy',
        label: 'A/C energy report',
        path: '/air-conditioner/energy-report',
        icon: 'bolt',
      },
    ],
  },
  {
    code: 'analytics',
    label: 'Analytics',
    icon: 'insight',
    children: [
      {
        code: 'energy-summary',
        label: 'Energy summary',
        path: '/analytics/energy-summary',
        icon: 'analysis',
      },
      {
        code: 'energy-analysis',
        label: 'Energy analysis',
        path: '/analytics/energy-analysis',
        icon: 'leaf',
      },
      {
        code: 'power-meter',
        label: 'Power meters (DPM)',
        path: '/analytics/power-meter',
        icon: 'bolt',
      },
      {
        code: 'consumption-group',
        label: 'Consumption group',
        path: '/analytics/consumption-group',
        icon: 'layers',
      },
      {
        code: 'trend',
        label: 'Trends',
        path: '/analytics/trend',
        icon: 'chart',
      },
    ],
  },
  {
    code: 'master',
    label: 'Master Management',
    icon: 'database',
    children: [
      {
        code: 'ac-group',
        label: 'A/C group master',
        path: '/master/ac-group',
        icon: 'equipment',
      },
      {
        code: 'ac-zone-setting',
        label: 'Zone setting',
        path: '/master/zone',
        icon: 'layers',
      },
    ],
  },
  {
    code: 'system',
    label: 'System',
    icon: 'wrench',
    children: [
      {
        code: 'activity-log',
        label: 'Activity Log',
        path: '/system/activity-log',
        icon: 'history',
      },
      {
        code: 'monitoring-setting',
        label: 'Settings',
        path: '/system/settings',
        icon: 'sliders',
      },
    ],
  },
  {
    code: 'setting',
    label: 'Settings',
    icon: 'settings',
    children: [
      {
        code: 'user',
        label: 'Users',
        path: '/setting/user',
        icon: 'users',
      },
      {
        code: 'position',
        label: 'Positions',
        path: '/setting/position',
        icon: 'briefcase',
      },
      {
        code: 'department',
        label: 'Departments',
        path: '/setting/department',
        icon: 'building',
      },
      {
        code: 'menu',
        label: 'Menus',
        path: '/setting/menu',
        icon: 'list',
      },
    ],
  },
]
function h(e, t, n) {
  e.forEach((e, r) => {
    n.push({
      menuCode: e.code,
      parentCode: t,
      parentName: null,
      menuName: e.label,
      path: e.path ?? null,
      icon: e.icon ?? null,
      sortOrder: (r + 1) * 10,
      positionCount: 0,
      isActive: true,
      createDate: l,
      createBy: s,
      updateDate: null,
      updateBy: null,
    })
    h(e.children ?? [], e.code, n)
  })
  return n
}
const g = h(m, null, [])
const _ = (e) => e.trim().toLowerCase()
function v(t, n) {
  const r = n.path.trim()
  const i = n.parentCode ? _(n.parentCode) : null
  if (r && !r.startsWith('/')) throw new ApiError('INVALID_PATH', 'path must start with /', 400)
  let a = i
  for (let n = 0; a !== null; n++) {
    const r = g.find((e) => e.menuCode === a)
    if (!r || r.menuCode === t || n > 20)
      throw new ApiError('INVALID_PARENT', 'parent menu does not exist or would create a cycle', 400)
    a = r.parentCode
  }
  return {
    menuCode: t,
    parentCode: i,
    parentName: null,
    menuName: n.menuName.trim(),
    path: r || null,
    icon: n.icon.trim() || null,
    sortOrder: n.sortOrder,
    positionCount: 0,
    isActive: n.isActive,
  }
}
const y = [
  ...g.map((e) => ({
    menuCode: e.menuCode,
    positionCode: 'P001',
    canView: true,
    canCreate: true,
    canEdit: true,
    canDelete: true,
    canCheck: true,
    canApprove: true,
    createBy: s,
  })),
  ...a.flatMap((e) =>
    e.permissions === '*'
      ? []
      : g
          .map((t) => ({
            menuCode: t.menuCode,
            actions: actionsFor(e.permissions, t.menuCode),
          }))
          .filter((e) => e.actions.length > 0)
          .map((t) => ({
            menuCode: t.menuCode,
            positionCode: e.positionCode,
            canView: t.actions.includes('view'),
            canCreate: t.actions.includes('create'),
            canEdit: t.actions.includes('edit'),
            canDelete: t.actions.includes('delete'),
            canCheck: t.actions.includes('check'),
            canApprove: t.actions.includes('approve'),
            createBy: s,
          })),
  ),
]
function b(e) {
  return d
    .map((t) => {
      const n = y.find((n) => n.menuCode === e && n.positionCode === t.positionCode)
      return {
        positionCode: t.positionCode,
        positionName: t.positionName,
        deptCode: t.deptCode,
        deptName: u.find((e) => e.deptCode === t.deptCode)?.deptName ?? null,
        isActive: t.isActive,
        canView: n?.canView ?? false,
        canCreate: n?.canCreate ?? false,
        canEdit: n?.canEdit ?? false,
        canDelete: n?.canDelete ?? false,
        canCheck: n?.canCheck ?? false,
        canApprove: n?.canApprove ?? false,
        hasRow: !!n,
      }
    })
    .filter((e) => (e.isActive || e.hasRow) && e.deptCode !== 'D001')
    .sort((e, t) => e.deptCode.localeCompare(t.deptCode) || e.positionCode.localeCompare(t.positionCode))
    .map(({ hasRow: e, ...t }) => t)
}
function x(t) {
  const n = _(t)
  if (!g.some((e) => e.menuCode === n)) throw new ApiError('NOT_FOUND', 'resource not found', 404)
  return n
}
function S(e) {
  const t = g.find((t) => t.menuCode === e.parentCode)
  return t ? [t.sortOrder, t.menuCode, 1, e.sortOrder, e.menuCode] : [e.sortOrder, e.menuCode, 0, 0, '']
}
function C(e, t) {
  const n = S(e)
  const r = S(t)
  for (let e = 0; e < n.length; e++) {
    const t = n[e]
    const i = r[e]
    if (t !== i)
      return typeof t == 'number' && typeof i == 'number' ? t - i : String(t).localeCompare(String(i))
  }
  return 0
}
const w = c({
  rows: g,
  key: (e) => e.menuCode,
  normalizeKey: _,
  searchBy: {
    menuCode: (e) => [e.menuCode],
    menuName: (e) => [e.menuName],
  },
  sort: C,
  create: (t) => {
    const n = _(t.menuCode)
    if (!/^[a-z][a-z0-9-]*$/.test(n))
      throw new ApiError('INVALID_CODE', 'code must be lowercase kebab-case', 400)
    return v(n, t)
  },
  update: (e, t) => v(t.menuCode, e),
  view: (e) => ({
    ...e,
    parentName: g.find((t) => t.menuCode === e.parentCode)?.menuName ?? null,
    positionCount: y.filter((t) => t.menuCode === e.menuCode && t.canView).length,
  }),
  beforeDelete: (e) =>
    g.some((t) => t.parentCode === e.menuCode) ? 'data is referenced by, or references, other data' : null,
})
const T = t({
  ...w,
  list(e = {}) {
    return w.list({
      page: e.page,
      pageSize: e.pageSize,
      q: e.q,
    })
  },
  async reorder(t, r) {
    const i = (t && _(t)) || null
    const a = g.filter((e) => e.parentCode === i)
    if (!a.length) throw new ApiError('NOT_FOUND', 'resource not found', 404)
    const o = r.map(_)
    if (!(
      o.length === a.length &&
      new Set(o).size === o.length &&
      o.every((e) => a.some((t) => t.menuCode === e))
    ))
      throw new ApiError('ORDER_MISMATCH', 'codes must list every child of the parent menu exactly once', 400)
    o.forEach((e, t) => {
      const n = g.find((t) => t.menuCode === e)
      n.sortOrder = (t + 1) * 10
      n.updateDate = new Date().toISOString()
      n.updateBy = f()
    })
    await n(void 0)
  },
  async getPermissions(e) {
    return n(b(x(e)))
  },
  async setPermissions(t, i) {
    const a = _(t)
    const s = new Map()
    for (let e of i) {
      const t = e.positionCode.trim().toUpperCase()
      s.set(t, {
        ...e,
        positionCode: t,
        canView: e.canView || e.canCreate || e.canEdit || e.canDelete || e.canCheck || e.canApprove,
      })
    }
    const c = [...s.values()]
    if (a === 'menu') {
      const t = r.find((e) => e.userId === f())
      const n = d.find((e) => e.positionCode === t?.positionCode)?.deptCode
      if (t && n !== 'D001' && !c.some((e) => e.positionCode === t.positionCode && e.canEdit))
        throw new ApiError(
          'SELF_LOCKOUT',
          'you cannot remove the edit permission of the menu page from your own position',
          400,
        )
    }
    if ((x(a), c.some((e) => !d.some((t) => t.positionCode === e.positionCode))))
      throw new ApiError('REFERENCE_CONFLICT', 'data is referenced by, or references, other data', 409)
    const l = (e) => d.find((t) => t.positionCode === e)?.deptCode === o
    for (let e = y.length - 1; e >= 0; e--) y[e].menuCode === a && !l(y[e].positionCode) && y.splice(e, 1)
    for (let e of c)
      e.canView &&
        !l(e.positionCode) &&
        y.push({
          ...e,
          menuCode: a,
          createBy: f(),
        })
    return n(b(a))
  },
})
i('menu', g)
i('menuAuth', y)
export { T as mockMenuApi, g as menuRows }
