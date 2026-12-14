import { hasMessage, locale, setLocale, translate } from '../i18n/index.js'
function useI18n() {
  function e(e, t) {
    const n = `menu.${e}`
    return hasMessage(n) ? translate(n) : t
  }
  return {
    t: translate,
    locale,
    setLocale,
    menuLabel: e,
  }
}
export { useI18n }
