const e = ['view', 'create', 'edit', 'delete', 'check', 'approve']
function actionsFor(t, n) {
  if (t === '*') return [...e]
  const r = t[n] ?? []
  return e.filter((e) => r.includes(e) || (e === 'view' && r.length > 0))
}
function buildMenuTree(e, n, r = false) {
  const i = e
    .filter((e) => e.isActive || r)
    .sort((e, t) => e.sortOrder - t.sortOrder || e.menuCode.localeCompare(t.menuCode))
  const a = (e, r) => {
    const o =
      r < 10
        ? i
            .filter((t) => t.parentCode === e.menuCode)
            .map((e) => a(e, r + 1))
            .filter((e) => e !== null)
        : []
    const s = actionsFor(n, e.menuCode)
    return o.length === 0 && !s.includes('view')
      ? null
      : {
          code: e.menuCode,
          label: e.menuName,
          path: e.path,
          icon: e.icon,
          actions: s,
          children: o,
        }
  }
  return i
    .filter((e) => e.parentCode === null)
    .map((e) => a(e, 0))
    .filter((e) => e !== null)
}
export { actionsFor, buildMenuTree }
