import { localeTag } from '../i18n/index.js'
function fullName(e) {
  return (
    [e.firstName, e.lastName]
      .map((e) => e?.trim())
      .filter(Boolean)
      .join(' ') || e.username
  )
}
function formatDateTime(t, n = localeTag()) {
  if (!t) return '-'
  const r = new Date(t)
  return Number.isNaN(r.getTime())
    ? '-'
    : r.toLocaleString(n, {
        dateStyle: 'medium',
        timeStyle: 'short',
      })
}
export { formatDateTime, fullName }
