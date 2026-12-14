<script>
var Su = {
  normal: IconCheckCircle,
  running: IconPower,
  idle: IconPause,
  off: IconPowerOff,
  warning: IconWarn,
  trouble: IconWarn,
  supervisory: IconInfo,
  alarm: IconAlarm,
  fault: IconAlarm,
  fire: IconFire,
  offline: IconLinkOff,
  unknown: IconUnknown,
}
</script>

<script setup>
import { computed } from 'vue'
import BmsChip from './BmsChip.vue'
import {
  IconAlarm,
  IconCheckCircle,
  IconFire,
  IconInfo,
  IconLinkOff,
  IconPause,
  IconPower,
  IconPowerOff,
  IconUnknown,
  IconWarn,
} from '../icons.js'
import { be as on } from '../../lib/bms.js'
import { useBmsText } from '../../stores/bms.js'
const props = defineProps({
  status: {},
  label: {},
  title: {},
})
const { tk: n } = useBmsText()
const r = computed(() => props.label ?? n(`bms.status.${props.status}`, props.status))
</script>

<template>
  <BmsChip :tone="on[status]" :icon="Su[status]" :label="r" :title="title" />
</template>
