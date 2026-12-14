function buildExportTable(e, n, r) {
  const i = n.filter((e) => e.label && e.exportable !== false)
  return {
    title: e,
    header: i.map((e) => e.label),
    rows: r.map((e) => i.map((n) => (n.exportValue ? n.exportValue(e) : t(e[n.key])))),
  }
}
function t(e) {
  return e == null ? null : typeof e == 'number' ? e : String(e)
}
function n(e, t, n = new Date()) {
  const i = (e) => String(e).padStart(2, '0')
  const a = `${n.getFullYear()}${i(n.getMonth() + 1)}${i(n.getDate())}-${i(n.getHours())}${i(n.getMinutes())}`
  return `${r(e)}_${a}.${t}`
}
const r = (e) => e.replace(/[\\/:*?"<>|]+/g, ' ').trim() || 'export'
function i(e, t, i = new Date()) {
  return e.fileName ? `${r(e.fileName)}.${t}` : n(e.title, t, i)
}
function downloadExport(e, t) {
  const n = t === 'xlsx' ? l(e) : s(e)
  const r = URL.createObjectURL(n)
  const a = document.createElement('a')
  a.href = r
  a.download = i(e, t)
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(r), 1000)
}
function o(e) {
  return [e.header, ...e.rows].map((e) => e.map(c).join(',')).join(`\r
`)
}
function s(e) {
  return new Blob(['﻿' + o(e)], {
    type: 'text/csv;charset=utf-8',
  })
}
function c(e) {
  if (e == null) return ''
  let t = String(e)
  if (typeof e == 'string' && /^[=+\-@\t\r]/.test(t)) t = `'${t}`
  return /[",\r\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t
}
function l(e) {
  const t = b(
    [
      [
        '[Content_Types].xml',
        u +
          '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>',
      ],
      [
        '_rels/.rels',
        u +
          '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>',
      ],
      [
        'xl/workbook.xml',
        u +
          `<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="${_(g(e.title))}" sheetId="1" r:id="rId1"/></sheets>` +
          (e.header.length
            ? `<definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">${_(`'${g(e.title).replace(/'/g, "''")}'`)}!${m(e, true)}</definedName></definedNames>`
            : '') +
          '</workbook>',
      ],
      [
        'xl/_rels/workbook.xml.rels',
        u +
          '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>',
      ],
      [
        'xl/styles.xml',
        u +
          '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs></styleSheet>',
      ],
      ['xl/worksheets/sheet1.xml', f(e)],
    ].map(([e, t]) => [e, d.encode(t)]),
  )
  return new Blob([t], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  })
}
const u = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
const d = new TextEncoder()
function f(e) {
  const t = [e.header, ...e.rows]
  const n = e.header.map((e, n) => Math.min(60, Math.max(8, ...t.map((e) => String(e[n] ?? '').length + 2))))
  const r = n.length
    ? '<cols>' +
      n.map((e, t) => `<col min="${t + 1}" max="${t + 1}" width="${e}" customWidth="1"/>`).join('') +
      '</cols>'
    : ''
  const i = t
    .map((e, t) => {
      const n = e.map((e, n) => p(`${h(n)}${t + 1}`, e, t === 0)).join('')
      return `<row r="${t + 1}">${n}</row>`
    })
    .join('')
  return (
    u +
    '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>' +
    r +
    `<sheetData>${i}</sheetData>` +
    (e.header.length ? `<autoFilter ref="${m(e, false)}"/>` : '') +
    '</worksheet>'
  )
}
function p(e, t, n) {
  const r = n ? ' s="1"' : ''
  return t == null || t === ''
    ? `<c r="${e}"${r}/>`
    : typeof t == 'number' && Number.isFinite(t)
      ? `<c r="${e}"${r}><v>${t}</v></c>`
      : `<c r="${e}"${r} t="inlineStr"><is><t xml:space="preserve">${_(String(t))}</t></is></c>`
}
function m(e, t) {
  const n = t ? '$' : ''
  return `${n}A${n}1:${n}${h(e.header.length - 1)}${n}${e.rows.length + 1}`
}
function h(e) {
  let t = ''
  for (let n = e + 1; n > 0; n = Math.floor((n - 1) / 26)) t = String.fromCharCode(65 + ((n - 1) % 26)) + t
  return t
}
function g(e) {
  return (
    e
      .replace(/[\\/?*[\]:]/g, ' ')
      .trim()
      .slice(0, 31) || 'Sheet1'
  )
}
function _(e) {
  return e
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F￾￿]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}
const v = (() => {
  const e = new Uint32Array(256)
  for (let t = 0; t < 256; t++) {
    let n = t
    for (let e = 0; e < 8; e++) n = n & 1 ? 3988292384 ^ (n >>> 1) : n >>> 1
    e[t] = n >>> 0
  }
  return e
})()
function y(e) {
  let t = 4294967295
  for (let n of e) t = v[(t ^ n) & 255] ^ (t >>> 8)
  return (t ^ 4294967295) >>> 0
}
function b(e, t = new Date()) {
  const n = (t.getHours() << 11) | (t.getMinutes() << 5) | (t.getSeconds() >> 1)
  const r = ((Math.max(t.getFullYear(), 1980) - 1980) << 9) | ((t.getMonth() + 1) << 5) | t.getDate()
  const i = []
  const a = []
  let o = 0
  for (let [t, s] of e) {
    const e = d.encode(t)
    const c = y(s)
    const l = new Uint8Array(30 + e.length)
    const u = new DataView(l.buffer)
    u.setUint32(0, 67324752, true)
    u.setUint16(4, 20, true)
    u.setUint16(6, 2048, true)
    u.setUint16(8, 0, true)
    u.setUint16(10, n, true)
    u.setUint16(12, r, true)
    u.setUint32(14, c, true)
    u.setUint32(18, s.length, true)
    u.setUint32(22, s.length, true)
    u.setUint16(26, e.length, true)
    l.set(e, 30)
    const f = new Uint8Array(46 + e.length)
    const p = new DataView(f.buffer)
    p.setUint32(0, 33639248, true)
    p.setUint16(4, 20, true)
    p.setUint16(6, 20, true)
    p.setUint16(8, 2048, true)
    p.setUint16(10, 0, true)
    p.setUint16(12, n, true)
    p.setUint16(14, r, true)
    p.setUint32(16, c, true)
    p.setUint32(20, s.length, true)
    p.setUint32(24, s.length, true)
    p.setUint16(28, e.length, true)
    p.setUint32(42, o, true)
    f.set(e, 46)
    i.push(l, s)
    a.push(f)
    o += l.length + s.length
  }
  const s = a.reduce((e, t) => e + t.length, 0)
  const c = new Uint8Array(22)
  const l = new DataView(c.buffer)
  l.setUint32(0, 101010256, true)
  l.setUint16(8, e.length, true)
  l.setUint16(10, e.length, true)
  l.setUint32(12, s, true)
  l.setUint32(16, o, true)
  const u = [...i, ...a, c]
  const f = new Uint8Array(u.reduce((e, t) => e + t.length, 0))
  let p = 0
  for (let e of u) (f.set(e, p), (p += e.length))
  return f
}
export { buildExportTable, downloadExport }
