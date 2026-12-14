<script>
var j =
  'flex w-full items-center gap-2.5 px-4 py-2 text-left text-sm text-slate-600 transition-colors hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'
</script>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import BaseButton from './BaseButton.vue'
import { IconChevronDown, IconDownload, IconFileSheet, IconLog_ as IconLog } from '../icons.js'
import { useI18n } from '../../composables/useI18n.js'
defineProps({
  loading: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
})
const emit = defineEmits(['export'])
const p = emit
const { t } = useI18n()
const _ = ref(false)
const root = ref(null)
function x(e) {
  _.value = false
  p('export', e)
}
function C(e) {
  if (root.value && !root.value.contains(e.target)) _.value = false
}
onMounted(() => document.addEventListener('click', C))
onBeforeUnmount(() => document.removeEventListener('click', C))
</script>

<template>
  <div ref="root" class="relative shrink-0">
    <BaseButton
      variant="secondary"
      :icon="IconDownload"
      icon-only-mobile
      :loading="loading"
      :disabled="disabled"
      aria-haspopup="menu"
      :aria-expanded="_"
      @click="_ = !_"
      @keydown.esc="_ = false"
    >
      {{ t('table.export') }} <IconChevronDown class="-mr-1 size-4 opacity-60" aria-hidden="true" />
    </BaseButton>
    <div
      v-if="_"
      role="menu"
      class="absolute right-0 z-30 mt-1 w-48 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 shadow-lg dark:border-white/[0.06] dark:bg-slate-900"
    >
      <button type="button" role="menuitem" :class="j" @click="x('xlsx')">
        <IconFileSheet class="size-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" /> {{ t('table.exportExcel') }}</button>
      <button type="button" role="menuitem" :class="j" @click="x('csv')">
        <IconLog class="size-4 text-slate-400" aria-hidden="true" /> {{ t('table.exportCsv') }}</button>
    </div>
  </div>
</template>
