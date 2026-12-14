<script setup>
import { computed } from 'vue'
import { withBase } from '../../lib/env.js'
const props = defineProps({
  url: {
    default: null,
  },
  name: {},
  size: {
    default: 'sm',
  },
})
const r = computed(() => props.name.trim().charAt(0).toUpperCase() || '?')
const a = computed(() => (props.url ? withBase(props.url) : null))
const o = computed(() => (props.size === 'lg' ? 'size-24 text-3xl' : 'size-9 text-sm'))
</script>

<template>
  <img v-if="a" :src="a" alt class="shrink-0 rounded-full object-cover" :class="o">
  <span v-else class="grid shrink-0 place-items-center rounded-full bg-brand-600 font-semibold text-white" :class="o" aria-hidden="true">{{ r }}</span>
</template>
