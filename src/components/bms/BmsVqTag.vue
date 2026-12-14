<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { cu, lu, su, wu } from '../../lib/bmsStatus.js'
import { useBmsStore, useBmsText } from '../../stores/bms.js'
const props = defineProps({
  state: {},
  now: {
    type: Boolean,
  },
  cls: {},
  label: {},
  val: {},
  unit: {},
})
const { tr } = useBmsText()
const { snapshot } = storeToRefs(useBmsStore())
const i = computed(() => snapshot.value?.gateway.connected ?? true)
const a = computed(() => su(props.state, i.value))
const s = computed(() => a.value.kind !== 'current' || props.now)
const c = computed(() =>
  props.label
    ? lu(props.state, i.value, props.label, props.val ?? null, props.unit ?? '', tr)
    : cu(a.value, tr),
)
</script>

<template>
  <span v-if="s" class="vq" :class="[`vq-${a.kind}`, cls]" :title="c">
    <component :is="wu[a.kind]" class="ic ic-sm" aria-hidden="true" />{{ cu(a, tr) }}</span>
</template>
