<script setup>
import { IconAlarm, IconLinkOff_, IconRotate } from '../icons.js'
import { useI18n } from '../../composables/useI18n.js'
defineProps({
  message: {},
  retryable: {
    type: Boolean,
    default: false,
  },
  busy: {
    type: Boolean,
    default: false,
  },
  keepsInput: {
    type: Boolean,
    default: true,
  },
})
const emit = defineEmits(['retry'])
const n = emit
const { t } = useI18n()
</script>

<template>
  <div
    v-if="message"
    role="alert"
    class="flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm"
    :class="retryable ? 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200' : 'border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300'"
  >
    <component :is="retryable ? IconLinkOff_ : IconAlarm" class="mt-0.5 size-4 shrink-0" aria-hidden="true" />
    <div class="flex-1">
      <p>{{ message }}</p>
      <p v-if="retryable &amp;&amp; keepsInput" class="mt-0.5 text-xs opacity-80">{{ t('errors.inputKept') }}</p>
    </div>
    <button
      v-if="retryable"
      type="button"
      class="-my-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-md border border-amber-300 px-2.5 py-1 text-xs font-medium transition-colors hover:bg-amber-100 disabled:opacity-60 dark:border-amber-800 dark:hover:bg-amber-900/40"
      :disabled="busy"
      @click="n('retry')"
    >
      <IconRotate class="size-3.5" :class="busy ? 'animate-spin' : ''" aria-hidden="true" /> {{ t('common.retry') }}</button>
  </div>
</template>
