<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { IconFloor } from '../../components/icons.js'
import { useBmsActions } from '../../composables/useBmsActions.js'
import { useI18n } from '../../composables/useI18n.js'
import { _ as E, d as Ce } from '../../lib/bms.js'
import { Xl as N, du as z, fu as Ge } from '../../lib/bmsStatus.js'
import { d as B, u as V } from '../../lib/bmsSvg.js'
import { useBmsStore, useBmsText } from '../../stores/bms.js'
const props = defineProps({
  floor: {},
  big: {
    type: Boolean,
    default: false,
  },
})
const { t } = useI18n()
const { tr, bt: te } = useBmsText()
const { snapshot, model } = storeToRefs(useBmsStore())
const m = useBmsActions()
const g = computed(() => V + B(props.floor.id, true))
const _ = computed(() =>
  model.value
    ? Ce.filter((e) => e.floorId === props.floor.id).map((e) => {
        const t_ = z(model.value, e.id)
        const [n, r, i, a] = e.rect
        return {
          a: e,
          x: n,
          y: r,
          w: i,
          h: a,
          cls: t_.cls,
          n: t_.alarms.length,
          label: Ge(t_.cls, tr),
        }
      })
    : [],
)
const ne = computed(() =>
  model.value
    ? E.filter((e) => e.floorId === props.floor.id && e.type !== 'fire_zone')
        .map((e) => {
          const t_2 = model.value.state(e.id)
          return {
            d: e,
            k: t_2.quality === 'stale' && !t_2.current ? 'stale' : N(t_2.status),
            title: `${e.id} — ${tr(`bms.status.${t_2.status}`)}${t_2.current ? '' : ' · ' + te(t_2.detail)}`,
          }
        })
        .filter((e) => !['ok', 'run', 'off'].includes(e.k))
    : [],
)
const re = computed(() => {
  if (!props.big) return '0 0 1000 640'
  const e = Ce.filter((e) => e.floorId === props.floor.id).map((e) => e.rect)
  if (!e.length) return '0 0 1000 640'
  const t_3 = Math.max(0, Math.min(...e.map((e) => e[0])) - 14)
  const n = Math.max(0, Math.min(...e.map((e) => e[1])) - 14)
  const r = Math.min(1000, Math.max(...e.map((e) => e[0] + e[2])) + 14)
  const a = Math.min(640, Math.max(...e.map((e) => e[1] + e[3])) + 14)
  return `${t_3} ${n} ${r - t_3} ${a - n}`
})
const y = computed(
  () =>
    (snapshot.value?.alarms ?? []).filter(
      (e) => e.floorId === props.floor.id && e.active && (e.active || !e.acked),
    ).length,
)
const ie = (e) => e.split(' (')[0].split(' / ')[0]
</script>

<template>
  <figure class="mini" :class="{ big: big }">
    <figcaption>
      <b>{{ floor.name }}</b>
      <span v-if="y" class="pill-n">{{ y }}</span>
      <button type="button" class="btn btn-sm right" :title="floor.drawing" @click="m.gotoArea(floor.id, null)">
        <IconFloor class="ic ic-sm" aria-hidden="true" />2D</button>
    </figcaption>
    <svg
      :viewBox="re"
      class="plan mini-svg"
      role="group"
      :aria-label="t('overview.miniAria', { floor: floor.name })"
    >
      <g v-html="g"></g>
      <g
        v-for="i in _"
        :key="i.a.id"
        class="m-area"
        tabindex="0"
        role="button"
        :aria-label="`${i.a.name} — ${i.label}${i.n ? `, Alarm ${i.n}` : ''}`"
        @click="m.gotoArea(floor.id, i.a.id)"
        @keydown.enter="m.gotoArea(floor.id, i.a.id)"
      >
        <rect class="area" :class="[`k-${i.a.kind}`, `a-${i.cls}`]" :x="i.x" :y="i.y" :width="i.w" :height="i.h">
          <title>{{ i.a.name }} — {{ i.label }}</title>
        </rect>
        <text v-if="i.w > 90 &amp;&amp; i.h > 40" class="m-name" :x="i.x + 6" :y="i.y + 16">{{ ie(i.a.name) }}</text>
        <g v-if="i.n" :transform="`translate(${i.x + i.w - 14},${i.y + 14})`">
          <circle r="11" class="m-n" :class="i.cls"></circle>
          <text y="4.5" text-anchor="middle" class="m-nt">{{ i.n }}</text>
        </g>
      </g>
      <circle
        v-for="e in ne"
        :key="e.d.id"
        class="m-dot"
        :cx="e.d.pos[0]"
        :cy="e.d.pos[1]"
        r="7"
        :fill="`var(--st-${e.k})`"
      >
        <title>{{ e.title }}</title>
      </circle>
    </svg>
  </figure>
</template>
