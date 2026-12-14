<script>
var H = 288,
  U = 512,
  W = 4
</script>

<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import BaseButton from '../../components/base/BaseButton.vue'
import BaseModal from '../../components/base/BaseModal.vue'
import { IconZoomIn, IconZoomOut } from '../../components/icons.js'
import { useI18n } from '../../composables/useI18n.js'
const props = defineProps({
  file: {},
  busy: {
    type: Boolean,
    default: false,
  },
})
const emit = defineEmits(['crop'])
const d = emit
const model = defineModel({
  type: Boolean,
  required: true,
})
const { t } = useI18n()
const S = ref('')
const img = ref(null)
const D = ref({
  w: 0,
  h: 0,
})
const O = ref(1)
const k = ref({
  x: 0,
  y: 0,
})
const A = computed(() => (D.value.w ? Math.max(H / D.value.w, H / D.value.h) : 1))
const j = computed(() => A.value * O.value)
function N(e, t_) {
  const n = D.value.w * j.value
  const r = D.value.h * j.value
  return {
    x: Math.min(0, Math.max(H - n, e)),
    y: Math.min(0, Math.max(H - r, t_)),
  }
}
function P(e) {
  const t_2 = Math.min(W, Math.max(1, e))
  const n = H / 2
  const r = t_2 / O.value
  const i = n - (n - k.value.x) * r
  const a = n - (n - k.value.y) * r
  O.value = t_2
  k.value = N(i, a)
}
watch(
  () => props.file,
  (e) => {
    if (S.value) URL.revokeObjectURL(S.value)
    S.value = e ? URL.createObjectURL(e) : ''
    D.value = {
      w: 0,
      h: 0,
    }
  },
  {
    immediate: true,
  },
)
onBeforeUnmount(() => {
  if (S.value) URL.revokeObjectURL(S.value)
})
function ee() {
  if (img.value) {
    D.value = {
      w: img.value.naturalWidth,
      h: img.value.naturalHeight,
    }
    O.value = 1
    k.value = N((H - D.value.w * j.value) / 2, (H - D.value.h * j.value) / 2)
  }
}
let I = null
function L(e) {
  e.currentTarget.setPointerCapture(e.pointerId)
  I = {
    x: e.clientX,
    y: e.clientY,
    ox: k.value.x,
    oy: k.value.y,
  }
}
function ne(e) {
  if (I) k.value = N(I.ox + e.clientX - I.x, I.oy + e.clientY - I.y)
}
function R() {
  I = null
}
function re(e) {
  P(O.value * (e.deltaY < 0 ? 1.1 : 1 / 1.1))
}
function oe() {
  if (!img.value || !D.value.w) return
  const e = document.createElement('canvas')
  e.width = U
  e.height = U
  const t_3 = e.getContext('2d')
  if (!t_3) return
  const n = H / j.value
  t_3.drawImage(img.value, -k.value.x / j.value, -k.value.y / j.value, n, n, 0, 0, U, U)
  e.toBlob((e) => e && d('crop', e), 'image/jpeg', 0.9)
}
</script>

<template>
  <BaseModal :title="t('profile.cropTitle')" :busy="busy" v-model="model">
    <template #footer>
      <BaseButton variant="ghost" :disabled="busy" @click="model = false">{{ t('common.cancel') }}</BaseButton>
      <BaseButton :loading="busy" :disabled="!D.w" @click="oe">{{ busy ? t('common.saving') : t('common.save') }}</BaseButton>
    </template>
    <template #default>
      <div class="flex flex-col items-center gap-4">
        <div
          class="relative size-72 cursor-grab touch-none overflow-hidden rounded-xl bg-slate-900 select-none active:cursor-grabbing"
          @pointerdown="L"
          @pointermove="ne"
          @pointerup="R"
          @pointercancel="R"
          @wheel.prevent="re"
        >
          <img
            v-if="S"
            ref="img"
            :src="S"
            alt
            draggable="false"
            class="pointer-events-none absolute left-0 top-0 max-w-none origin-top-left"
            :style="{ width: `${D.w}px`, height: `${D.h}px`, transform: `translate(${k.x}px, ${k.y}px) scale(${j})` }"
            @load="ee"
          >
          <div
            class="pointer-events-none absolute inset-0 rounded-full shadow-[0_0_0_9999px_rgba(15,23,42,0.6)] ring-2 ring-white/80"
            aria-hidden="true"
          ></div>
        </div>
        <div class="flex w-72 items-center gap-3 text-slate-400">
          <IconZoomOut class="size-4 shrink-0" aria-hidden="true" />
          <input
            type="range"
            min="1"
            :max="W"
            step="0.01"
            :value="O"
            :aria-label="t('profile.zoom')"
            class="w-full accent-brand-600"
            @input="P(Number($event.target.value))"
          >
          <IconZoomIn class="size-4 shrink-0" aria-hidden="true" />
        </div>
        <p class="text-xs text-slate-400">{{ t('profile.cropHint') }}</p>
      </div>
    </template>
  </BaseModal>
</template>
