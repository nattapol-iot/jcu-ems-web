import { ref } from 'vue'
import { en } from './locales/en.js'
import { ja } from './locales/ja.js'
import { th } from './locales/th.js'
import { zh } from './locales/zh.js'
import { APP_ID } from '../lib/env.js'
const LOCALES = [
  {
    code: 'en',
    label: 'English',
    tag: 'en-US',
  },
  {
    code: 'th',
    label: 'ไทย',
    tag: 'th-TH',
  },
  {
    code: 'ja',
    label: '日本語',
    tag: 'ja-JP',
  },
  {
    code: 'zh',
    label: '中文',
    tag: 'zh-CN',
  },
]
const messages = {
  en,
  th,
  ja,
  zh,
}
const ln = `${APP_ID}:locale`
function un(e) {
  return LOCALES.some((t) => t.code === e)
}
function dn() {
  try {
    const e = localStorage.getItem(ln)
    if (un(e)) return e
  } catch {}
  return 'en'
}
const locale = ref(dn())
function fn(e) {
  if (typeof document !== 'undefined') document.documentElement.lang = e
}
fn(locale.value)
function setLocale(e) {
  locale.value = e
  fn(e)
  try {
    localStorage.setItem(ln, e)
  } catch {}
}
function localeTag() {
  return LOCALES.find((e) => e.code === locale.value)?.tag ?? 'en-US'
}
function hn(e, t) {
  let n = e
  for (let e of t.split('.')) {
    if (typeof n != 'object' || !n) return
    n = n[e]
  }
  return typeof n == 'string' ? n : void 0
}
function hasMessage(e) {
  return hn(messages.en, e) !== void 0
}
function translate(e, t) {
  const n = hn(messages[locale.value], e) ?? hn(messages.en, e) ?? e
  return t ? n.replace(/\{(\w+)\}/g, (e, n) => String(t[n] ?? e)) : n
}
export { LOCALES, hasMessage, locale, localeTag, setLocale, translate }
