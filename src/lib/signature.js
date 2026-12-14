function e(e) {
  return new Promise((t, n) => {
    const r = new Image()
    r.onload = () => t(r)
    r.onerror = () => n(Error('cannot load signature image'))
    r.src = e
  })
}
async function loadImageResized(t, n = 480) {
  const r = await e(t)
  const i = Math.min(1, n / r.naturalWidth)
  const a = document.createElement('canvas')
  a.width = Math.max(1, Math.round(r.naturalWidth * i))
  a.height = Math.max(1, Math.round(r.naturalHeight * i))
  a.getContext('2d')?.drawImage(r, 0, 0, a.width, a.height)
  return new Promise((e, t) => a.toBlob((n) => (n ? e(n) : t(Error('cannot encode signature'))), 'image/png'))
}
function readAsDataUrl(e) {
  return new Promise((t, n) => {
    const r = new FileReader()
    r.onload = () => t(String(r.result))
    r.onerror = () => n(r.error)
    r.readAsDataURL(e)
  })
}
export { loadImageResized, readAsDataUrl }
