<script>
var Cu = {
    good: IconCheckCircle,
    stale: IconClock,
    offline: IconLinkOff,
    unknown: IconUnknown,
  },
  Mu = {
    good: 'ok',
    stale: 'stale',
    offline: 'offline',
    unknown: 'unknown',
  }
</script>

<script setup>
import { computed } from 'vue'
import BmsChip from './BmsChip.vue'
import { IconCheckCircle, IconClock, IconLinkOff, IconUnknown } from '../icons.js'
import { useBmsText } from '../../stores/bms.js'
const props = defineProps({
  quality: {},
  compact: {
    type: Boolean,
  },
})
const { tk: n } = useBmsText()
const r = computed(() => props.quality ?? 'unknown')
const i = computed(() => n(`bms.quality.${r.value}${props.compact ? '' : 'Long'}`, r.value))
</script>

<template>
  <BmsChip :tone="Mu[r]" :icon="Cu[r]" :label="i" :title="n(`bms.quality.${r}Long`)" />
</template>
