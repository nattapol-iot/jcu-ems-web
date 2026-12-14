import { computed, shallowRef } from 'vue'
import { errorMessage, fieldErrorsOf, isRetryable, validationMessage } from '../api/error.js'
import { translate } from '../i18n/index.js'
function useFormError() {
  const e = shallowRef(null)
  const t = computed(() => {
    const t = fieldErrorsOf(e.value?.error)
    return Object.fromEntries(Object.entries(t).map(([e, t]) => [e, validationMessage(t)]))
  })
  const n = computed(() =>
    e.value
      ? Object.keys(t.value).length
        ? translate('errors.checkFields')
        : errorMessage(e.value.error)
      : null,
  )
  const r = computed(() => !!e.value?.retry && isRetryable(e.value.error))
  function i(t, n = {}) {
    e.value = {
      error: t,
      retry: n.retry ?? true,
    }
  }
  function a() {
    e.value = null
  }
  return {
    message: n,
    fieldErrors: t,
    retryable: r,
    set: i,
    clear: a,
  }
}
export { useFormError }
