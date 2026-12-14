<script setup>
import { useI18n } from '../../composables/useI18n.js'
defineProps({
  active: {
    type: Boolean,
  },
})
const { t } = useI18n()
</script>

<template>
  <span
    class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium"
    :class="active ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400' : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'"
  >
    <span class="size-1.5 rounded-full" :class="active ? 'bg-emerald-500' : 'bg-slate-400'" aria-hidden="true"></span> {{ active ? t('table.active') : t('table.inactive') }}</span>
</template>
