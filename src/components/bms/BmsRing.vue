<script setup>
import { computed } from 'vue'
const props = defineProps({
  segs: {},
  size: {
    default: 68,
  },
  sw: {
    default: 9,
  },
})
const h = computed(() => {
  const e = (props.size - props.sw) / 2
  const t = 2 * Math.PI * e
  const n = props.size / 2
  const r = props.segs.filter((e) => e.v > 0)
  const i = r.reduce((e, t) => e + t.v, 0)
  let a = 0
  return {
    r: e,
    h: n,
    arcs: r.map((e) => {
      const n = (e.v / i) * t
      const o = r.length > 1 ? 2 : 0
      const s = {
        ...e,
        dash: `${Math.max(n - o, 0.01)} ${t}`,
        off: -a,
      }
      a += n
      return s
    }),
  }
})
</script>

<template>
  <span class="ringw" :style="{ width: `${size}px`, height: `${size}px` }">
    <svg :viewBox="`0 0 ${size} ${size}`" :width="size" :height="size">
      <circle :r="h.r" :cx="h.h" :cy="h.h" fill="none" stroke="var(--border)" :stroke-width="sw"></circle>
      <circle
        v-for="(t, n) in h.arcs"
        :key="n"
        :r="h.r"
        :cx="h.h"
        :cy="h.h"
        fill="none"
        :stroke="t.color"
        :stroke-width="sw"
        :stroke-dasharray="t.dash"
        :stroke-dashoffset="t.off"
        :transform="`rotate(-90 ${h.h} ${h.h})`"
      >
        <title>{{ t.label }}: {{ t.v }}</title>
      </circle>
    </svg>
    <span class="ring-c">
      <slot />
    </span>
  </span>
</template>
