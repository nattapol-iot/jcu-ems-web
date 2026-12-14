<script>
var S = 'block rounded bg-slate-200 motion-safe:animate-pulse dark:bg-slate-800'
</script>

<script setup>
import { useI18n } from '../../composables/useI18n.js'
defineProps({
  fields: {},
  columns: {
    default: 1,
  },
})
const { t } = useI18n()
</script>

<template>
  <div
    v-if="fields"
    role="status"
    aria-busy="true"
    class="grid gap-4"
    :class="columns === 2 ? 'sm:grid-cols-2' : ''"
  >
    <span class="sr-only">{{ t('table.loading') }}</span>
    <div v-for="e in fields" :key="e" class="flex flex-col gap-1.5" aria-hidden="true">
      <span :class="[S, 'h-3.5', e % 2 ? 'w-1/3' : 'w-1/4']"></span>
      <span :class="[S, 'h-[2.375rem] rounded-lg']"></span>
    </div>
    <div class="flex items-center gap-2" :class="columns === 2 ? 'sm:col-span-2' : ''" aria-hidden="true">
      <span :class="[S, 'size-4']"></span>
      <span :class="[S, 'h-3.5 w-20']"></span>
    </div>
  </div>
  <span v-else :class="S" aria-hidden="true"></span>
</template>
