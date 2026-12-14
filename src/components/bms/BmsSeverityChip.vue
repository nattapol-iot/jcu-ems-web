<script>
var Tu = {
    critical: IconFire,
    alarm: IconAlarm,
    warning: IconWarn,
  },
  Nu = {
    critical: 'critical',
    alarm: 'alarm',
    warning: 'warn',
  }
</script>

<script setup>
import BmsChip from './BmsChip.vue'
import { IconAlarm, IconFire, IconWarn } from '../icons.js'
import { useBmsText } from '../../stores/bms.js'
defineProps({
  severity: {},
})
const { tk: t } = useBmsText()
</script>

<template>
  <BmsChip :tone="Nu[severity]" :icon="Tu[severity]" :label="t(`bms.severity.${severity}`, severity)" />
</template>
