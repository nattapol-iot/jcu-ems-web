<script setup>
import { IconLoader } from '../icons.js'
defineProps({
  variant: {
    default: 'primary',
  },
  size: {
    default: 'md',
  },
  type: {
    default: 'button',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  loading: {
    type: Boolean,
    default: false,
  },
  icon: {},
  form: {},
  iconOnlyMobile: {
    type: Boolean,
    default: false,
  },
})
const t = {
  primary: 'bg-brand-600 text-white shadow-sm shadow-brand-600/25 hover:bg-brand-700',
  secondary:
    'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700',
  danger: 'bg-red-600 text-white shadow-sm shadow-red-600/25 hover:bg-red-700',
  ghost: 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800',
}
const n = {
  md: 'h-9 px-3.5 text-sm max-sm:h-11',
  sm: 'h-8 px-2.5 text-[0.8125rem]',
}
</script>

<template>
  <button
    :type="type"
    :form="form"
    :disabled="disabled || loading"
    class="inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-lg font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-60"
    :class="[t[variant], n[size], iconOnlyMobile ? 'max-sm:size-11 max-sm:px-0' : '']"
  >
    <IconLoader v-if="loading" class="size-4 animate-spin" aria-hidden="true" />
    <component v-else-if="icon" :is="icon" class="size-4" aria-hidden="true" />
    <span v-if="iconOnlyMobile" class="inline-flex items-center gap-1.5 max-sm:sr-only">
      <slot />
    </span>
    <slot v-else />
  </button>
</template>
