<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import BmsChip from './BmsChip.vue'
import BmsQualityChip from './BmsQualityChip.vue'
import { su, wu } from '../../lib/bmsStatus.js'
import { useBmsStore, useBmsText } from '../../stores/bms.js'
const props = defineProps({
  state: {},
})
const { tk: n } = useBmsText()
const { snapshot } = storeToRefs(useBmsStore())
const i = computed(() => su(props.state, snapshot.value?.gateway.connected ?? true))
const a = {
  lastknown: 'stale',
  stale: 'stale',
  awaiting: 'stale',
  nodata: 'unknown',
  current: 'ok',
}
</script>

<template>
  <BmsQualityChip v-if="i.kind === 'current'" quality="good" />
  <BmsQualityChip v-else-if="state.quality === 'offline' &amp;&amp; i.kind === 'lastknown'" quality="offline" />
  <BmsChip
    v-else
    :tone="a[i.kind]"
    :icon="wu[i.kind]"
    :label="n(`fp.vqChip.${i.kind}`)"
    :title="n('fp.dataQuality')"
  />
</template>
