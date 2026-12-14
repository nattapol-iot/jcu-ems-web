<script setup>
import { computed } from 'vue'
import { IconClock } from '../icons.js'
import { useI18n } from '../../composables/useI18n.js'
import { V as w, W as C } from '../../lib/bms.js'
import { D } from '../../lib/bmsRange.js'
const props = defineProps({
  state: {},
  presets: {},
  mode: {
    default: 'clock',
  },
  min: {
    default: 0,
  },
  now: {
    default: 0,
  },
})
const { t } = useI18n()
const _ = props.state
const v = computed(() => D(_, props.mode, props.min, props.now || Date.now()))
const y = computed(() => _.preset === 'custom')
const b = computed(() => (props.min ? w(props.min) : ''))
const x = computed(() => w(props.now || Date.now()))
const S = computed(() => ({
  dFrom: (y.value && _.dFrom) || w(v.value.from),
  dTo: (y.value && _.dTo) || w(v.value.to),
  tFrom: y.value ? _.tFrom || '00:00' : C(v.value.from),
  tTo: y.value ? _.tTo || '23:59' : C(v.value.to),
}))
function T(e, t_) {
  if (_.preset !== 'custom') {
    _.dFrom = S.value.dFrom
    _.dTo = S.value.dTo
    _.tFrom = S.value.tFrom
    _.tTo = S.value.tTo
    _.preset = 'custom'
  }
  _[e] = t_
}
function E(e, t_2) {
  _[e] = +t_2
  if (_.hFrom === _.hTo) _.hTo = Math.min(24, _.hFrom + 1)
}
const O = (e) => String(e).padStart(2, '0')
</script>

<template>
  <div class="rg-bar">
    <div class="seg sm rg-presets" role="group" :aria-label="t('range.aria')">
      <button v-for="n in presets" :key="n" type="button" :aria-pressed="_.preset === n" @click="_.preset = n">{{ t(`range.p.${n}`) }}</button>
    </div>
    <span class="rg-dates" :class="{ on: y }">
      <IconClock class="ic ic-sm" aria-hidden="true" />
      <input
        type="date"
        class="input input-sm"
        :value="S.dFrom"
        :min="b"
        :max="x"
        :aria-label="t('range.dFrom')"
        @change="T('dFrom', $event.target.value)"
      >
      <input
        v-if="mode === 'clock'"
        type="time"
        class="input input-sm"
        :value="S.tFrom"
        :aria-label="t('range.tFrom')"
        @change="T('tFrom', $event.target.value)"
      >
      <span class="muted">–</span>
      <input
        type="date"
        class="input input-sm"
        :value="S.dTo"
        :min="b"
        :max="x"
        :aria-label="t('range.dTo')"
        @change="T('dTo', $event.target.value)"
      >
      <input
        v-if="mode === 'clock'"
        type="time"
        class="input input-sm"
        :value="S.tTo"
        :aria-label="t('range.tTo')"
        @change="T('tTo', $event.target.value)"
      >
    </span>
    <label v-if="mode === 'hours'" class="rg-hours" :title="t('range.hoursTitle')">
      <IconClock class="ic ic-sm" aria-hidden="true" />
      <span class="small muted">{{ t('range.hours') }}</span>
      <select
        class="select select-sm"
        :value="_.hFrom"
        :aria-label="t('range.hFrom')"
        @change="E('hFrom', $event.target.value)"
      >
        <option v-for="e in 24" :key="e" :value="e - 1">{{ O(e - 1) }}:00</option>
      </select>
      <span class="muted">–</span>
      <select
        class="select select-sm"
        :value="_.hTo"
        :aria-label="t('range.hTo')"
        @change="E('hTo', $event.target.value)"
      >
        <option v-for="e in 24" :key="e" :value="e">{{ O(e) }}:00</option>
      </select>
    </label>
    <slot />
  </div>
</template>
