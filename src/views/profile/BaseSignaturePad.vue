<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from '../../composables/useI18n.js'
const props = defineProps({
  label: {},
  disabled: {
    type: Boolean,
  },
})
const model = defineModel({
  required: true,
})
const { t } = useI18n()
const canvas = ref(null)
let c = false
let l = null
let d = null
let p = null
function m() {
  return canvas.value?.getContext('2d') ?? null
}
function _() {
  const e = canvas.value
  if (!e) return
  const t_ = window.devicePixelRatio || 1
  const { width, height } = e.getBoundingClientRect()
  e.width = Math.round(width * t_)
  e.height = Math.round(height * t_)
  const i = m()
  if (i) {
    i.setTransform(t_, 0, 0, t_, 0, 0)
    i.lineWidth = 2.5
    i.lineCap = 'round'
    i.lineJoin = 'round'
    i.strokeStyle = '#0f172a'
    v()
  }
}
function v() {
  const e = canvas.value
  const t_2 = m()
  if (!e || !t_2 || (t_2.clearRect(0, 0, e.width, e.height), !model.value)) return
  const n = new Image()
  n.onload = () => {
    const { width: r, height: i } = e.getBoundingClientRect()
    const a = Math.min(r / n.naturalWidth, i / n.naturalHeight)
    const o = n.naturalWidth * a
    const s = n.naturalHeight * a
    t_2.drawImage(n, (r - o) / 2, (i - s) / 2, o, s)
  }
  n.src = model.value
}
function S(e) {
  const t_3 = canvas.value.getBoundingClientRect()
  return {
    x: e.clientX - t_3.left,
    y: e.clientY - t_3.top,
  }
}
function T(e) {
  if (!canvas.value) return
  canvas.value.setPointerCapture(e.pointerId)
  c = true
  l = S(e)
  const t_4 = m()
  t_4?.beginPath()
  t_4?.arc(l.x, l.y, 1.2, 0, Math.PI * 2)
  t_4?.fill()
}
function E(e) {
  if (!c || !l) return
  const t_5 = S(e)
  const n = m()
  if (n) {
    n.beginPath()
    n.moveTo(l.x, l.y)
    n.lineTo(t_5.x, t_5.y)
    n.stroke()
    l = t_5
  }
}
function D() {
  if (c) {
    c = false
    l = null
    p = canvas.value?.toDataURL('image/png') ?? null
    model.value = p
  }
}
function O() {
  model.value = null
}
watch(model, (e) => {
  if (!c && e !== p) v()
})
onMounted(() => {
  _()
  if (canvas.value && 'ResizeObserver' in window) {
    d = new ResizeObserver(_)
    d.observe(canvas.value)
  }
})
onBeforeUnmount(() => d?.disconnect())
</script>

<template>
  <div class="flex flex-col gap-1.5">
    <div class="flex items-center justify-between gap-2">
      <span class="text-sm font-medium text-slate-700 dark:text-slate-300">{{ label }}</span>
      <button
        v-if="model &amp;&amp; !disabled"
        type="button"
        class="min-h-9 rounded-lg px-3 text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
        @click="O"
      >
        {{ t('profile.clearSign') }}</button>
    </div>
    <div
      class="relative overflow-hidden rounded-xl border-2 border-dashed border-slate-300 bg-white dark:border-slate-600"
    >
      <canvas
        ref="canvas"
        class="block h-40 w-full touch-none"
        :class="disabled ? 'pointer-events-none' : 'cursor-crosshair'"
        :aria-label="label"
        role="img"
        @pointerdown.prevent="T"
        @pointermove.prevent="E"
        @pointerup="D"
        @pointercancel="D"
        @pointerleave="D"
      ></canvas>
      <template v-if="model"></template>
      <span
        v-else
        class="pointer-events-none absolute inset-x-0 bottom-3 text-center text-sm text-slate-400"
        aria-hidden="true"
      >
        {{ disabled ? t('profile.notSigned') : t('profile.signHere') }}</span>
      <span class="pointer-events-none absolute inset-x-6 bottom-10 border-b border-slate-200" aria-hidden="true"></span>
    </div>
  </div>
</template>
