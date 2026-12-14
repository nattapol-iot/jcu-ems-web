<script setup>
defineProps({
  icon: {},
  label: {},
  tone: {
    default: 'default',
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})
const t = {
  default: 'hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200',
  danger: 'hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 dark:hover:text-red-400',
  success:
    'hover:bg-emerald-50 hover:text-emerald-600 dark:hover:bg-emerald-950/40 dark:hover:text-emerald-400',
}
</script>

<template>
  <button
    type="button"
    :title="label"
    :aria-label="label"
    :disabled="disabled"
    class="rounded-lg p-1.5 text-slate-400 transition-colors not-dark:group-hover/row:bg-white not-dark:group-hover/row:text-slate-500 not-dark:group-hover/row:ring-1 not-dark:group-hover/row:ring-slate-200 max-sm:p-2.5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-slate-400"
    :class="t[tone]"
  >
    <component :is="icon" class="size-[1.05rem]" aria-hidden="true" />
  </button>
</template>
