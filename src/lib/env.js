const APP_NAME = 'Pegasus'
const APP_ID = 'jcu-web'
const n = import.meta.env.BASE_URL.replace(/\/+$/, '')
function withBase(e) {
  return e.startsWith('/') && !e.startsWith('//') ? n + e : e
}
const COMPANY_NAME = 'Tomas Tech Co., Ltd.'
export { APP_ID, APP_NAME, COMPANY_NAME, withBase }
