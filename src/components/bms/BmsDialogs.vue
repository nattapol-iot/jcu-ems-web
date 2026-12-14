<script>
var ul = {
  id: 'dlg-title',
}
</script>

<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { IconCheck, IconFire, IconWarn } from '../icons.js'
import { useBmsActions } from '../../composables/useBmsActions.js'
import { useI18n } from '../../composables/useI18n.js'
import { useBmsStore, useBmsText, useBmsUiStore } from '../../stores/bms.js'
const t = useBmsUiStore()
const { snapshot } = storeToRefs(useBmsStore())
const { t: r } = useI18n()
const { bt } = useBmsText()
const a = useBmsActions()
const s = computed(() => t.dialog)
const c = computed(() =>
  s.value?.kind === 'fireAck'
    ? s.value.ids.map((e) => snapshot.value?.alarms.find((t) => t.id === e)).filter((e) => !!e)
    : [],
)
function l() {
  t.dialog = null
}
async function u() {
  if (s.value?.kind !== 'fireAck') return
  const e = s.value.ids
  t.dialog = null
  await a.ackNow(e, true)
}
async function d() {
  if (s.value?.kind !== 'ask') return
  const e = s.value.fn
  t.dialog = null
  await e()
}
</script>

<template>
  <Teleport to="body">
    <div v-if="s" class="dialog-back" @click.self="l">
      <div
        v-if="s.kind === 'fireAck'"
        class="dialog sm"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="dlg-title"
      >
        <div class="dialog-h">
          <IconFire class="ic" aria-hidden="true" />
          <h2 id="dlg-title">{{ r('bmsDlg.fireTitle') }}</h2>
        </div>
        <div class="dialog-b">
          <div class="note warn">
            <IconWarn class="ic" aria-hidden="true" />
            <div>
              {{ r('bmsDlg.fireLead') }} <b>{{ r('bmsDlg.fireBold') }}</b>
              <br>{{ r('bmsDlg.fireRest') }}</div>
          </div>
          <ul style="margin: 0; padding-left: 18px">
            <li v-for="e in c" :key="e.id" class="small">
              <span class="mono">{{ e.deviceId }}</span> {{ bt(e.message) }}</li>
          </ul>
          <div class="small muted">{{ r('bmsDlg.firePanel') }}</div>
        </div>
        <div class="dialog-f">
          <button type="button" class="btn" @click="l">{{ r('common.cancel') }}</button>
          <button type="button" class="btn btn-primary" @click="u">
            <IconCheck class="ic ic-sm" aria-hidden="true" />{{ r('bmsDlg.fireOk') }}</button>
        </div>
      </div>
      <div
        v-else
        class="dialog sm"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="dlg-title"
        aria-describedby="dlg-msg"
      >
        <div class="dialog-h">
          <IconWarn class="ic" aria-hidden="true" />
          <h2 id="dlg-title">{{ s.title }}</h2>
        </div>
        <div class="dialog-b">
          <p id="dlg-msg" style="margin: 0; white-space: pre-line">{{ s.msg }}</p>
        </div>
        <div class="dialog-f">
          <button type="button" class="btn" @click="l">{{ r('common.cancel') }}</button>
          <button type="button" class="btn btn-primary" @click="d">{{ s.ok }}</button>
        </div>
      </div>
    </div>
  </Teleport>
</template>
