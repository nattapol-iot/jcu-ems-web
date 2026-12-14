import { ApiError, recoverSession } from './http.js'
import { hasMessage, translate } from '../i18n/index.js'
function createLazyApi(n, r = []) {
  let i = null
  return new Proxy(
    {},
    {
      get(a, o) {
        return async (...a) => {
          const s = await (i ??= n())
          const c = s[o]
          if (typeof c != 'function') throw Error(`mock api has no method ${String(o)}`)
          try {
            return await c.apply(s, a)
          } catch (n) {
            if (n instanceof ApiError && n.status === 401 && !r.includes(o) && (await recoverSession()))
              return c.apply(s, a)
            throw n
          }
        }
      },
    },
  )
}
function errorMessage(e) {
  if (e instanceof ApiError) {
    const t = e.status !== void 0 && e.status >= 500
    const i = `errors.${t && e.code === 'HTTP_ERROR' ? 'INTERNAL_ERROR' : e.code}`
    return hasMessage(i) ? translate(i) : t ? translate('errors.INTERNAL_ERROR') : e.message
  }
  return e instanceof Error ? e.message : translate('errors.unknown')
}
function isRetryable(e) {
  return e instanceof ApiError && (e.code === 'NETWORK_ERROR' || (e.status !== void 0 && e.status >= 500))
}
function fieldErrorsOf(e) {
  return e instanceof ApiError && e.fields ? e.fields : {}
}
function validationMessage(e) {
  const [t, n = ''] = e.split('=', 2)
  switch (t) {
    case 'required':
      return translate('validation.required')
    case 'max':
      return translate('validation.maxLength', {
        n,
      })
    case 'min':
      return translate('validation.minLength', {
        n,
      })
    case 'email':
      return translate('validation.email')
    case 'duplicate':
      return translate('validation.duplicate')
    default:
      return translate('validation.format')
  }
}
export { createLazyApi, errorMessage, fieldErrorsOf, isRetryable, validationMessage }
