<script>
var w = ['value', 'required', 'disabled']
</script>

<script setup>
import { computed, nextTick, onBeforeUnmount, ref, useId, watch } from 'vue'
import { IconAlarm, IconCheck, IconChevronDown, IconSearch_ as IconSearch } from '../icons.js'
import { useFieldValidation } from '../../composables/useFieldValidation.js'
import { useI18n } from '../../composables/useI18n.js'
const props = defineProps({
  label: {},
  options: {},
  placeholder: {},
  hint: {},
  required: {
    type: Boolean,
  },
  disabled: {
    type: Boolean,
  },
  error: {},
  touch: {
    type: Boolean,
  },
  searchable: {
    type: Boolean,
    default: void 0,
  },
})
const model = defineModel({
  required: true,
})
const { t } = useI18n()
const control = ref(null)
const trigger = ref(null)
const panel = ref(null)
const searchBox = ref(null)
const listEl = ref(null)
const { error, onInvalid, onInput } = useFieldValidation(
  () => props.error,
  () => control.value,
)
const I = useId()
const L = useId()
const R = useId()
const z = ref(false)
const B = ref('')
const V = ref(-1)
const H = ref({
  left: 0,
  width: 0,
  maxHeight: 280,
})
const U = computed(() => props.searchable ?? props.options.length > 5)
const W = computed(() => props.options.find((e) => e.value === model.value) ?? null)
const G = computed(() => {
  const e = B.value.trim().toLocaleLowerCase()
  const t_ = e ? props.options.filter((t_2) => t_2.label.toLocaleLowerCase().includes(e)) : props.options
  return !props.required && !e
    ? [
        {
          value: null,
          label: props.placeholder ?? '—',
        },
        ...t_,
      ]
    : t_
})
function K() {
  const e = trigger.value
  if (!e) return
  const t_3 = e.getBoundingClientRect()
  const n = window.innerHeight - t_3.bottom - 4 - 8
  const r = t_3.top - 4 - 8
  const i = n < 240 && r > n
  H.value = {
    left: t_3.left,
    width: t_3.width,
    maxHeight: Math.max(160, Math.min(360, i ? r : n)),
    ...(i
      ? {
          bottom: window.innerHeight - t_3.top + 4,
        }
      : {
          top: t_3.bottom + 4,
        }),
  }
}
async function q(e = '') {
  if (!(props.disabled || z.value)) {
    B.value = e
    z.value = true
    K()
    V.value = Math.max(
      0,
      G.value.findIndex((e) => e.value === model.value),
    )
    await nextTick()
    if (U.value) {
      searchBox.value?.focus()
    } else listEl.value?.focus()
    X()
  }
}
function J(e = true) {
  if (z.value) {
    z.value = false
    B.value = ''
    if (e) trigger.value?.focus()
  }
}
function Y(e) {
  model.value = e
  J()
  nextTick(() => control.value?.dispatchEvent(new Event('change')))
}
function X() {
  nextTick(() =>
    listEl.value?.querySelector(`[data-index="${V.value}"]`)?.scrollIntoView({
      block: 'nearest',
    }),
  )
}
function Z(e) {
  const t_4 = G.value.length
  if (e.key === 'ArrowDown') (e.preventDefault(), (V.value = t_4 ? (V.value + 1) % t_4 : -1), X())
  else if (e.key === 'ArrowUp') (e.preventDefault(), (V.value = t_4 ? (V.value - 1 + t_4) % t_4 : -1), X())
  else if (e.key === 'Home' || e.key === 'End')
    (e.preventDefault(), (V.value = e.key === 'Home' ? 0 : t_4 - 1), X())
  else if (e.key === 'Enter') {
    e.preventDefault()
    const t_5 = G.value[V.value]
    if (t_5) Y(t_5.value)
  } else e.key === 'Escape' ? (e.preventDefault(), e.stopPropagation(), J()) : e.key === 'Tab' && J(false)
}
function xe(e) {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    q()
  } else
    U.value && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && (e.preventDefault(), q(e.key))
}
watch(B, () => {
  V.value = G.value.length ? 0 : -1
})
function Q(e) {
  const t_6 = e.target
  if (!trigger.value?.contains(t_6) && !panel.value?.contains(t_6)) J(false)
}
function $(e) {
  if (!panel.value?.contains(e.target)) K()
}
watch(z, (e) => {
  const t_7 = e ? document.addEventListener : document.removeEventListener
  t_7.call(document, 'pointerdown', Q, true)
  t_7.call(document, 'scroll', $, true)
  ;(e ? window.addEventListener : window.removeEventListener).call(window, 'resize', K)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', Q, true)
  document.removeEventListener('scroll', $, true)
  window.removeEventListener('resize', K)
})
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <span
      v-if="label"
      :id="L"
      class="text-sm font-medium text-slate-700 dark:text-slate-300"
      @click="trigger?.focus()"
    >
      {{ label }} <span v-if="required" class="text-red-500" aria-hidden="true">*</span>
    </span>
    <div class="relative">
      <button
        ref="trigger"
        type="button"
        role="combobox"
        :disabled="disabled"
        aria-haspopup="listbox"
        :aria-expanded="z"
        :aria-controls="R"
        :aria-labelledby="label ? L : undefined"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="error ? I : undefined"
        class="flex w-full items-center gap-2 rounded-lg border bg-white px-3 py-1.5 text-left text-sm min-h-9 max-sm:min-h-11 max-sm:text-base outline-none transition focus:ring-4 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400 dark:bg-slate-800 dark:disabled:bg-slate-800/50"
        :class="[error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/15 dark:border-red-500' : z ? 'border-brand-500 ring-4 ring-brand-500/10' : 'border-slate-200 focus:border-brand-500 focus:ring-brand-500/10 dark:border-slate-700', touch ? 'sm:min-h-10' : '']"
        @click="z ? J() : q()"
        @keydown="xe"
      >
        <span
          class="min-w-0 flex-1 truncate"
          :class="W ? 'text-slate-900 dark:text-slate-100' : 'text-slate-400 dark:text-slate-500'"
        >
          {{ W?.label ?? placeholder ?? '—' }}</span>
        <IconChevronDown
          class="size-3 shrink-0 text-slate-400 transition-transform"
          :class="z ? 'rotate-180' : ''"
          aria-hidden="true"
        />
      </button>
      <select
        ref="control"
        :value="model ?? ''"
        :required="required"
        :disabled="disabled"
        tabindex="-1"
        aria-hidden="true"
        class="pointer-events-none absolute inset-0 size-full opacity-0"
        @invalid="onInvalid"
        @change="onInput"
        @focus="trigger?.focus()"
      >
        <option value></option>
        <option v-for="e in options" :key="e.value" :value="e.value">{{ e.label }}</option>
      </select>
    </div>
    <Teleport to="body">
      <div
        v-if="z"
        ref="panel"
        class="fixed z-[80] flex min-w-48 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg dark:border-white/[0.06] dark:bg-slate-900"
        :style="{ left: `${H.left}px`, width: `${H.width}px`, top: H.top === undefined ? undefined : `${H.top}px`, bottom: H.bottom === undefined ? undefined : `${H.bottom}px`, maxHeight: `${H.maxHeight}px` }"
      >
        <div v-if="U" class="border-b border-slate-100 p-2 dark:border-slate-800">
          <div class="relative">
            <IconSearch
              class="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              v-model="B"
              ref="searchBox"
              type="search"
              autocomplete="off"
              :placeholder="t('table.search')"
              :aria-label="t('table.search')"
              :aria-controls="R"
              :aria-activedescendant="V >= 0 ? `${R}-${V}` : undefined"
              class="w-full rounded-lg border border-slate-200 bg-white py-1.5 pr-2 pl-8 text-sm min-h-9 max-sm:min-h-11 max-sm:text-base text-slate-900 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              @keydown="Z"
            >
          </div>
        </div>
        <ul
          :id="R"
          ref="listEl"
          role="listbox"
          :tabindex="U ? -1 : 0"
          :aria-labelledby="label ? L : undefined"
          :aria-activedescendant="!U &amp;&amp; V >= 0 ? `${R}-${V}` : undefined"
          class="flex-1 overflow-y-auto py-1 outline-none"
          @keydown="Z"
        >
          <li
            v-for="(n, i) in G"
            :id="`${R}-${i}`"
            :key="n.value ?? ''"
            :data-index="i"
            role="option"
            :aria-selected="n.value === model"
            class="flex cursor-pointer items-center gap-2 px-3 py-2 text-sm max-sm:min-h-11 max-sm:text-base"
            :class="[i === V ? 'bg-slate-100 dark:bg-slate-800' : '', n.value === model ? 'font-medium text-brand-600 dark:text-brand-400' : n.value === null ? 'text-slate-400 dark:text-slate-500' : 'text-slate-700 dark:text-slate-300']"
            @mousemove="V = i"
            @click="Y(n.value)"
          >
            <span class="min-w-0 flex-1 truncate">{{ n.label }}</span>
            <IconCheck
              v-if="n.value === model &amp;&amp; n.value !== null"
              class="size-3.5 shrink-0"
              aria-hidden="true"
            />
          </li>
          <template v-if="G.length"></template>
          <li v-else class="px-3 py-4 text-center text-sm text-slate-500 dark:text-slate-400">{{ t('table.noMatch') }}</li>
        </ul>
      </div>
    </Teleport>
    <span v-if="error" :id="I" class="flex items-center gap-1 text-xs text-red-600 dark:text-red-400">
      <IconAlarm class="size-3.5 shrink-0" aria-hidden="true" /> {{ error }}</span>
    <span v-else-if="hint" class="text-xs text-slate-400">{{ hint }}</span>
  </div>
</template>
