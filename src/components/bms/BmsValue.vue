<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { $ as Jt, W as vn } from '../../lib/bms.js'
import { wu } from '../../lib/bmsStatus.js'
import { useBmsStore, useBmsText } from '../../stores/bms.js'
const props = defineProps({
  state: {},
  noTag: {
    type: Boolean,
  },
})
const { tk: n } = useBmsText()
const { snapshot } = storeToRefs(useBmsStore())
const i = computed(() => Jt(props.state, snapshot.value?.gateway.connected ?? true))
const a = computed(() =>
  props.state.current ? props.state.valueText : (props.state.lastValueText ?? props.state.valueText),
)
const s = computed(() => {
  const e = props.state
  return e.quality === 'stale'
    ? 'is-stale'
    : e.quality === 'offline'
      ? 'is-offline'
      : e.status === 'alarm'
        ? 'c-alarm'
        : e.status === 'warning'
          ? 'c-warn'
          : ''
})
const c = computed(() => {
  const e = vn(props.state.lastTs)
  return i.value === 'current'
    ? ''
    : i.value === 'nodata'
      ? n('bms.vq.nodata')
      : n(`bms.vq.${i.value}`).replace('{time}', e)
})
</script>

<template>
  <span v-if="a === '—'" class="val muted">—</span>
  <template v-else>
    <span class="val" :class="s">
      {{ a }}<span v-if="state.unit" class="u">{{ state.unit }}</span>
    </span>
    <span v-if="!noTag &amp;&amp; c" class="vq ml-1.5" :class="`vq-${i}`" :title="c">
      <component :is="wu[i]" class="ic" aria-hidden="true" />{{ c }}</span>
  </template>
</template>
