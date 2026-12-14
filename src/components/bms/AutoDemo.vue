<script setup>
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from '../../composables/useI18n.js'
import { useScenario } from '../../composables/useScenario.js'
import { useToast } from '../../composables/useToast.js'
import { useBmsText, useBmsUiStore } from '../../stores/bms.js'
import { ms } from '../../lib/bmsScenarios.js'
import { IconPause, IconChevronRight, IconX } from '../icons.js'

const props = defineProps({ loop: Boolean })
const emit = defineEmits(['finish'])
const { t } = useI18n()
const { tk } = useBmsText()
const { apply } = useScenario()
const ui = useBmsUiStore()
const router = useRouter()
const toast = useToast()
const steps = ['normal', 'hightemp', 'qaCooling', 'triage', 'repeatAlarm', 'normal'].map((id) =>
  ms.find((item) => item.id === id),
)
const duration = 15
const index = ref(0)
const remaining = ref(duration)
const paused = ref(false)
const busy = ref(false)
const stopping = ref(false)
const last = computed(() => index.value === steps.length - 1)
const title = computed(() =>
  last.value ? t('scenario.restored') : tk(`bms.scenario.${steps[index.value].id}.label`),
)
const originalLayers = new Set(ui.floor.layers)
let timer
let disposed = false

async function showStep(number) {
  busy.value = true
  clearInterval(timer)
  try {
    const { id, go } = steps[number]
    ui.closeFp()
    await apply(id)
    if (disposed) return
    if (go.floor) {
      ui.floor.id = go.floor
      ui.floor.vb = null
      ui.floor.area = null
      ui.floor.layers.add('ac')
      ui.floor.layers.add('temp')
    }
    const path = go.path + (id === 'triage' ? '?status=active' : id === 'repeatAlarm' ? '&days=30' : '')
    await router.replace(path)
    if (disposed) return
    if (router.currentRoute.value.path !== router.resolve(path).path) throw new Error()
    index.value = number
    remaining.value = duration
    if (stopping.value) {
      if (id !== 'normal') return await showStep(steps.length - 1)
      emit('finish')
      return
    }
    timer = setInterval(() => {
      if (!paused.value && !document.hidden && --remaining.value <= 0) advance()
    }, 1000)
  } catch {
    if (!disposed) {
      toast.error(t('scenario.failedSwitch'))
      emit('finish')
    }
  } finally {
    busy.value = false
  }
}
function advance() {
  if (busy.value || stopping.value) return
  if (last.value && !props.loop) {
    clearInterval(timer)
    toast.success(t('scenario.complete'))
    emit('finish')
    return
  }
  // The closing normal screen doubles as the next loop's opening.
  showStep(last.value ? 1 : index.value + 1)
}
function stop() {
  if (stopping.value) return
  stopping.value = true
  if (!busy.value) showStep(steps.length - 1)
}
function keydown(e) {
  if (e.key === 'Escape') stop()
}
onMounted(() => {
  window.addEventListener('keydown', keydown)
  showStep(0)
})
onBeforeUnmount(() => {
  disposed = true
  clearInterval(timer)
  window.removeEventListener('keydown', keydown)
  ui.floor.layers = originalLayers
})
</script>

<template>
  <header class="topbar player">
    <strong>Auto Demo <span v-if="loop">↻</span></strong>
    <span class="step">{{ index + 1 }} / {{ steps.length }}</span>
    <b class="topic" aria-live="polite" :title="title">{{ title }}</b>
    <span class="clock">{{ busy ? '…' : remaining + 's' }}</span>
    <button
      type="button"
      class="btn btn-sm pause"
      :disabled="busy"
      :aria-label="t(paused ? 'scenario.resume' : 'scenario.pause')"
      @click="paused = !paused"
    >
      <span v-if="paused">▶</span><IconPause v-else class="ic" /><span class="caption">{{
        t(paused ? 'scenario.resume' : 'scenario.pause')
      }}</span>
    </button>
    <button
      type="button"
      class="btn btn-sm next"
      :disabled="busy"
      :aria-label="t('scenario.next')"
      @click="advance"
    >
      <IconChevronRight class="ic" /><span class="caption">{{ t('scenario.next') }}</span>
    </button>
    <button
      type="button"
      class="btn btn-sm stop"
      :disabled="stopping"
      :aria-label="t('scenario.stop')"
      @click="stop"
    >
      <IconX class="ic" /><span class="caption">{{ t('scenario.stop') }}</span>
    </button>
    <i
      aria-hidden="true"
      :style="{ width: ((index + 1 - remaining / duration) / steps.length) * 100 + '%' }"
    ></i>
  </header>
</template>
<style scoped>
.player {
  position: relative;
  gap: 10px;
  font-variant-numeric: tabular-nums;
}
.player strong,
.step {
  color: var(--accent);
  white-space: nowrap;
}
.step {
  border-radius: 6px;
  background: var(--accent-weak);
  padding: 4px 8px;
}
.topic {
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.clock {
  margin-left: auto;
  color: var(--text-2);
}
.player i {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 3px;
  background: var(--accent);
}
.player .stop {
  color: var(--st-alarm);
}
@media (max-width: 1000px) {
  .caption {
    display: none;
  }
  .player .btn {
    padding: 6px;
    min-width: 32px;
    justify-content: center;
  }
}
@media (max-width: 640px) {
  .player {
    gap: 5px;
    padding: 0 6px;
  }
  .player strong {
    display: none;
  }
  .step {
    padding: 3px;
  }
  .topic {
    font-size: 12px;
    white-space: normal;
    line-height: 1.3;
    max-height: 3.9em;
  }
}
</style>
