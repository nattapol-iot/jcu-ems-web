import { computed, nextTick, ref, watch } from 'vue'
import { translate } from '../i18n/index.js'
function useFieldValidation(e, t) {
  const n = ref(null)
  const r = ref(false)
  watch(
    () => e?.(),
    async (e) => {
      r.value = false
      const n = t?.()
      if (e && n) {
        await nextTick()
        Oo(n, '[aria-invalid="true"]')
      }
    },
  )
  const i = computed(() => {
    const t = n.value
    return t ? ('text' in t ? t.text : translate(t.key, t.params)) : (!r.value && e?.()) || ''
  })
  function a(e) {
    e.preventDefault()
    const t = e.target
    n.value = ko(t)
    Oo(t, 'input:invalid, select:invalid, textarea:invalid')
  }
  function o(e) {
    r.value = true
    if (n.value && e.target.validity.valid) n.value = null
  }
  return {
    error: i,
    onInvalid: a,
    onInput: o,
  }
}
function Oo(e, t) {
  if (e.form?.querySelector(t) === e) e.focus()
}
function ko(e) {
  const t = e.validity
  const n = e
  return t.valueMissing
    ? {
        key: e instanceof HTMLSelectElement ? 'validation.choose' : 'validation.required',
      }
    : t.typeMismatch
      ? {
          key: n.type === 'email' ? 'validation.email' : 'validation.format',
        }
      : t.badInput
        ? {
            key: 'validation.number',
          }
        : t.tooShort
          ? {
              key: 'validation.minLength',
              params: {
                n: n.minLength,
              },
            }
          : t.tooLong
            ? {
                key: 'validation.maxLength',
                params: {
                  n: n.maxLength,
                },
              }
            : t.rangeUnderflow
              ? {
                  key: 'validation.min',
                  params: {
                    n: n.min,
                  },
                }
              : t.rangeOverflow
                ? {
                    key: 'validation.max',
                    params: {
                      n: n.max,
                    },
                  }
                : t.stepMismatch
                  ? {
                      key: 'validation.step',
                    }
                  : t.patternMismatch
                    ? {
                        key: 'validation.format',
                      }
                    : {
                        text: e.validationMessage,
                      }
}
export { useFieldValidation }
