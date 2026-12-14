<script>
var Qc = 4
</script>

<script setup>
import { onBeforeUnmount, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { IconAlarm, IconCheck, IconFire, IconPin, IconWarn, IconX } from '../icons.js'
import { useBmsActions } from '../../composables/useBmsActions.js'
import { useI18n } from '../../composables/useI18n.js'
import { K as Rt, Se as rn, W as vn, w as Ht } from '../../lib/bms.js'
import { useBmsPermissions, useBmsStore, useBmsText } from '../../stores/bms.js'
const t = {
  warning: 8,
  alarm: 14,
  critical: 0,
}
const { t: n } = useI18n()
const { bt, floorName, areaName } = useBmsText()
const { snapshot, model } = storeToRefs(useBmsStore())
const l = useBmsActions()
const u = useBmsPermissions()
const d = useRoute()
const f = ref([])
let p = null
let m = null
let h = null
let g = -1000000000
function _(e) {
  if (!e.out) {
    e.out = true
    setTimeout(() => (f.value = f.value.filter((t) => t !== e)), 320)
  }
}
const v = (e) =>
  e.severity === 'critical'
    ? Ht[e.deviceId]?.type.startsWith('fire')
      ? IconFire
      : IconAlarm
    : e.severity === 'alarm'
      ? IconAlarm
      : IconWarn
function y() {
  document.querySelectorAll('.bell-btn, .sev-chips, .sidebar .nav .pill-n').forEach((e) => {
    e.classList.remove('bump')
    e.offsetWidth
    e.classList.add('bump')
  })
}
watch(snapshot, (e) => {
  if (!e || !model.value) return
  const t = model.value.currentAlarms()
  for (let t of f.value) {
    const n = e.alarms.find((e) => e.id === t.a.id)
    if (!n || n.acked || (!n.active && n.severity !== 'critical')) {
      _(t)
    } else t.a = n
  }
  const n = e.alarms.filter((e) => e.active && (e.severity === 'alarm' || e.severity === 'critical'))
  const r = (e) => `${e.id}:${e.severity}`
  if (h === null) h = new Set(n.map(r))
  else for (let e of n) h.has(r(e)) || (h.add(r(e)), e.acked || (g = Date.now()))
  const i = document.documentElement.style
  i.setProperty('--attn-age', String(Math.round(Math.min(900000000, Math.max(0, Date.now() - g)))))
  i.setProperty('--clock', String(Math.round(performance.now())))
  const a = model.value.alarmCounts()
  if (p === null) {
    p = new Set(t.map((e) => e.id))
    m = a
    return
  }
  const o = t
    .filter((e) => e.active && !e.acked && !p.has(e.id))
    .sort((e, t) => rn[t.severity] - rn[e.severity])
  t.forEach((e) => p.add(e.id))
  if (o.length)
    f.value = [
      ...o.map((e) => ({
        a: e,
        out: false,
      })),
      ...f.value,
    ]
  const s = d.path === '/monitoring/overview' ? 1 : Qc
  f.value
    .filter((e) => !e.out)
    .slice(s)
    .forEach(_)
  if (m && (a.unacked > m.unacked || a.active > m.active)) y()
  m = a
})
function x(e) {
  _(e)
}
const C = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
const w = []
watch(
  () => f.value.length,
  () => {
    if (C)
      for (let e of f.value)
        t[e.a.severity] && !e.out && w.push(setTimeout(() => _(e), t[e.a.severity] * 1000))
  },
)
onBeforeUnmount(() => w.forEach(clearTimeout))
</script>

<template>
  <Teleport to="body">
    <div id="alerts" class="alerts-host" aria-live="assertive">
      <div
        v-for="e in f"
        :key="e.a.id"
        class="alert-card"
        :class="[`sev-${e.a.severity}`, { out: e.out }]"
        :role="e.a.severity === 'warning' ? 'status' : 'alert'"
      >
        <span class="ac-ic">
          <component :is="v(e.a)" class="ic" aria-hidden="true" />
        </span>
        <div class="ac-b">
          <div class="ac-h">
            <span class="ac-sev">{{ n(`bms.severity.${e.a.severity}`) }}</span>
            <span class="mono ac-t">{{ vn(Rt(e.a.startTs)) }}</span>
          </div>
          <b class="ac-m">{{ bt(e.a.message) }}</b>
          <span v-if="model?.alarmUnconfirmed(e.a)" class="unc-tag" :title="n('alarmCenter.unconfirmedHint')">{{ n('alarmCenter.unconfirmed') }}</span>
          <span class="ac-s">
            <span class="mono">{{ e.a.deviceId }}</span> · {{ floorName(e.a.floorId) }} › {{ areaName(e.a.areaId) }}</span>
          <span class="ac-a">
            <button type="button" class="btn btn-sm" @click="l.alarmLocate(e.a.id)">
              <IconPin class="ic ic-sm" aria-hidden="true" />{{ n('bmsUi.locate') }}</button>
            <button v-if="u.canAck()" type="button" class="btn btn-sm ac-ack" @click="l.ackFlow([e.a.id])">
              <IconCheck class="ic ic-sm" aria-hidden="true" />{{ n('alarmCenter.ack') }}</button>
          </span>
        </div>
        <button type="button" class="ac-x" :aria-label="n('bmsUi.closeAlert')" @click.stop="_(e)">
          <IconX class="ic ic-sm" aria-hidden="true" />
        </button>
        <i
          v-if="t[e.a.severity]"
          class="ac-p"
          :style="{ animationDuration: `${t[e.a.severity]}s` }"
          @animationend="x(e)"
        ></i>
        <i v-else class="ac-p sticky"></i>
      </div>
    </div>
  </Teleport>
</template>
