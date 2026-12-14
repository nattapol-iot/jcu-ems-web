<script>
var to = {
    class: 'min-w-0 truncate text-base font-semibold tracking-tight',
  },
  io = 0
</script>

<script setup>
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'
import { IconX } from '../icons.js'
import { useI18n } from '../../composables/useI18n.js'
import { useViewport } from '../../composables/useViewport.js'
const props = defineProps({
  title: {},
  busy: {
    type: Boolean,
    default: false,
  },
  size: {
    default: 'md',
  },
  closeOnBackdrop: {
    type: Boolean,
    default: false,
  },
  onTop: {
    type: Boolean,
    default: false,
  },
  mobile: {
    default: 'full',
  },
})
const emit = defineEmits(['close'])
const r = emit
const model = defineModel({
  type: Boolean,
  required: true,
})
const { t } = useI18n()
const { isMobile } = useViewport()
const panel = ref(null)
function l() {
  if (!props.busy) {
    model.value = false
    r('close')
  }
}
watch(model, async (e) => {
  d(e)
  if (e) {
    await nextTick()
    ;(
      (isMobile.value
        ? null
        : panel.value?.querySelector(
            'input:not([disabled]), select:not([disabled]), textarea:not([disabled])',
          )) ?? panel.value
    )?.focus()
  }
})
onBeforeUnmount(() => d(false))
let u = false
function d(e) {
  if (e !== u && typeof document !== 'undefined') {
    if (((u = e), e && io === 0)) {
      const e = window.innerWidth - document.documentElement.clientWidth
      document.body.style.paddingRight = e > 0 ? `${e}px` : ''
    }
    io += e ? 1 : -1
    document.body.style.overflow = io > 0 ? 'hidden' : ''
    if (io === 0) document.body.style.paddingRight = ''
  }
}
</script>

<template>
  <Teleport to="body">
    <div
      v-if="model"
      class="fixed inset-0 flex justify-center bg-slate-900/50 backdrop-blur-[2px] sm:items-center sm:p-4"
      :class="[onTop ? 'z-[70]' : 'z-50', mobile === 'sheet' ? 'items-end' : 'items-stretch']"
      role="dialog"
      aria-modal="true"
      :aria-label="title"
      @keydown.esc="l"
    >
      <div class="absolute inset-0" @click="closeOnBackdrop &amp;&amp; l()"></div>
      <div
        ref="panel"
        tabindex="-1"
        class="relative flex w-full flex-col bg-white shadow-xl outline-none sm:max-h-[calc(100dvh-2rem)] sm:rounded-2xl sm:border sm:border-slate-200 dark:bg-slate-900 sm:dark:border-slate-800"
        :class="[size === 'full' ? 'sm:max-w-none' : size === 'lg' ? 'sm:max-w-2xl' : 'sm:max-w-lg', mobile === 'sheet' ? 'max-h-[85dvh] rounded-t-2xl border-t border-slate-200 dark:border-slate-800' : size === 'full' ? 'h-[100dvh] pt-[env(safe-area-inset-top)] sm:h-[calc(100dvh-2rem)] sm:pt-0' : 'h-[100dvh] pt-[env(safe-area-inset-top)] sm:h-auto sm:pt-0']"
      >
        <span
          v-if="mobile === 'sheet'"
          class="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-slate-300 sm:hidden dark:bg-slate-700"
          aria-hidden="true"
        ></span>
        <div class="flex shrink-0 items-center gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <h2 class="min-w-0 truncate text-base font-semibold tracking-tight">{{ title }}</h2>
          <button
            type="button"
            class="-mr-1 ml-auto rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 disabled:opacity-40 max-sm:-mr-2 max-sm:p-2.5 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            :disabled="busy"
            :aria-label="t('common.close')"
            @click="l"
          >
            <IconX class="size-5" aria-hidden="true" />
          </button>
        </div>
        <div
          class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5"
          :class="$slots.footer ? '' : 'pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:pb-5'"
        >
          <slot />
        </div>
        <div
          v-if="$slots.footer"
          class="flex shrink-0 items-center justify-end gap-2 border-t border-slate-200 px-5 py-4 max-sm:flex-wrap max-sm:pb-[calc(1rem+env(safe-area-inset-bottom))] max-sm:[&amp;>*]:flex-1 dark:border-slate-800"
        >
          <slot name="footer" />
        </div>
      </div>
    </div>
  </Teleport>
</template>
