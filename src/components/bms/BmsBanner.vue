<script setup>
import { computed, ref, watch } from 'vue'
import { IconAlarm, IconFire, IconLinkOff, IconPin } from '../icons.js'
import { useBmsActions } from '../../composables/useBmsActions.js'
import { useI18n } from '../../composables/useI18n.js'
import { G as zt, K as Rt, h as _n, w as Ht, x as qt } from '../../lib/bms.js'
import { useBmsPermissions, useBmsStore, useBmsText } from '../../stores/bms.js'
const { t } = useI18n()
const { bt, floorName, areaName, ago } = useBmsText()
const s = useBmsPermissions()
const c = useBmsActions()
const l = useBmsStore()
const u = computed(() => l.snapshot)
const d = computed(() => (u.value && !u.value.gateway.connected ? u.value.gateway : null))
const f = computed(
  () =>
    [...(l.model?.currentAlarms().filter((e) => e.severity === 'critical') ?? [])].sort(
      (e, t) => (Rt(t.startTs) ?? 0) - (Rt(e.startTs) ?? 0),
    )[0] ?? null,
)
const p = computed(() => !!f.value && !!Ht[f.value.deviceId]?.type.startsWith('fire'))
const m = computed(() => _n.filter((e) => e.id !== qt.id && u.value?.paths[e.id]?.ownDown))
const h = computed(() => !!d.value || !!f.value || m.value.length > 0)
const g = ref(false)
watch(h, (e) => {
  if (e) {
    g.value = false
    requestAnimationFrame(() => (g.value = true))
  }
})
</script>

<template>
  <div id="banner" :class="{ slide: g }" :style="h ? undefined : { display: 'none' }">
    <div v-if="d" class="banner gw" role="alert">
      <IconLinkOff class="ic" aria-hidden="true" />
      <span>
        <b>{{ t('banner.gatewayDown') }}</b> {{ t('banner.gatewayDownSince', { time: zt(Rt(d.downSince)), ago: ago(Rt(d.downSince), Rt(u?.at) ?? Date.now()) }) }}</span>
      <RouterLink class="btn btn-sm right" to="/monitoring/network">{{ t('menu.network') }}</RouterLink>
    </div>
    <div v-else-if="f" class="banner" role="alert">
      <component :is="p ? IconFire : IconAlarm" class="ic" aria-hidden="true" />
      <span>
        <b>{{ bt(f.message) }}</b> · {{ floorName(f.floorId) }} › {{ areaName(f.areaId) }} · {{ t('banner.started', { time: zt(Rt(f.startTs)) }) }} · {{ f.active ? 'Active' : t('alarmCenter.state.rtn') }} · <template v-if="f.acked">{{ t('banner.ackedBy', { name: f.ackBy ?? '' }) }}</template>
        <b v-else>{{ t('alarmCenter.unacked') }}</b>
        <span v-if="p" class="small"> · {{ t('banner.fireNote') }}</span>
      </span>
      <span class="right row">
        <button type="button" class="btn btn-sm" @click="c.alarmLocate(f.id)">
          <IconPin class="ic ic-sm" aria-hidden="true" />{{ t('bmsUi.locate') }}</button>
        <template v-if="f.acked"></template>
        <button v-else type="button" class="btn btn-sm" :disabled="!s.canAck()" @click="c.ackFlow([f.id])">{{ t('alarmCenter.ack') }}</button>
      </span>
    </div>
    <div v-else-if="m.length" class="banner gw" role="status">
      <IconLinkOff class="ic" aria-hidden="true" />
      <span>
        <b>{{ t('banner.pathDown', { names: m.map(e => e.name).join(', ') }) }}</b> — {{ t('banner.pathDownHint') }}<template v-if="m.some(e => e.id === 'DIII')"> · {{ t('banner.noAcControl') }}</template>
      </span>
      <RouterLink class="btn btn-sm right" to="/monitoring/network">{{ t('banner.viewNetwork') }}</RouterLink>
    </div>
  </div>
</template>
