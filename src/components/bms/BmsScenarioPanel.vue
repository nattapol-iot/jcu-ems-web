<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { errorMessage } from '../../api/error.js'
import { IconFlask, IconX } from '../icons.js'
import { useI18n } from '../../composables/useI18n.js'
import { useToast } from '../../composables/useToast.js'
import { _ as en } from '../../lib/bms.js'
import { useScenario } from '../../composables/useScenario.js'
import { useSessionStore } from '../../stores/session.js'
import { ms, demos } from '../../lib/bmsScenarios.js'
import { bmsApi, useBmsStore, useBmsText, useBmsUiStore } from '../../stores/bms.js'
const emit = defineEmits(['close', 'start'])
const { apply } = useScenario()
const session = useSessionStore()
const allowed = computed(() =>
  ['bms-overview', 'floor-plan', 'alarm-center'].every((code) => session.can(code)),
)
const loop = ref(false)
function start() {
  emit('close')
  emit('start', loop.value)
}
const n = emit
const { t } = useI18n()
const { tk: i } = useBmsText()
const a = useToast()
const s = useRouter()
const c = useBmsStore()
const l = useBmsUiStore()
const u = ref(false)
const search = ref('')
const newOnly = ref(false)
const normal = ms.find((item) => item.id === 'normal')
const choices = computed(() => {
  const query = search.value.trim().toLowerCase()
  return (newOnly.value ? demos : ms).filter((item) =>
    [item.id, i(`bms.scenario.${item.id}.label`), i(`bms.scenario.${item.id}.desc`)].some((value) =>
      value.toLowerCase().includes(query),
    ),
  )
})
const d = ['success', 'timeout', 'failed', 'partial']
async function f(e) {
  await bmsApi.setBehavior(e)
  await c.refresh()
  a.info(
    t('scenario.behaviorSet', {
      v: t(`scenario.beh.${e}`),
    }),
  )
}
async function p(e) {
  u.value = true
  try {
    await apply(e.id)
    a.success(`Scenario: ${i(`bms.scenario.${e.id}.label`)}`)
    n('close')
    const t_ = e.go ?? {}
    if (t_.floor) {
      if (l.floor.id !== t_.floor) l.floor.vb = null
      l.floor.id = t_.floor
      l.floor.area = null
    }
    if (t_.path) await s.push(t_.path)
    if (t_.device) l.openFp(t_.device)
    if (t_.group) l.openGroup(en.filter((e) => e.type === 'ac' && e.floorId === t_.group).map((e) => e.id))
  } catch (e) {
    a.error(errorMessage(e))
  } finally {
    u.value = false
  }
}
function m(e) {
  if (e.key === 'Escape') n('close')
}
const list = ref(null)
const closeButton = ref(null)
const opener = document.activeElement
onMounted(() => {
  window.addEventListener('keydown', m)
  closeButton.value?.focus({ preventScroll: true })
  list.value?.querySelector('[aria-pressed="true"]')?.scrollIntoView({ block: 'nearest' })
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', m)
  opener?.focus({ preventScroll: true })
})
</script>

<template>
  <Teleport to="body">
    <div class="scrim" @click="n('close')"></div>
    <aside class="sc-panel" role="dialog" aria-modal="true" aria-labelledby="sc-title">
      <div class="drawer-h">
        <div class="dicon">
          <IconFlask class="ic" aria-hidden="true" />
        </div>
        <div class="min-w-0 flex-1">
          <h2 id="sc-title">{{ t('scenario.title') }}</h2>
          <div class="loc">{{ t('scenario.hint') }}</div>
        </div>
        <button
          ref="closeButton"
          type="button"
          class="icon-btn"
          :aria-label="t('common.close')"
          @click="n('close')"
        >
          <IconX class="ic" aria-hidden="true" />
        </button>
      </div>
      <div class="scenario-tools">
        <div class="tools-line tour-start">
          <button class="btn btn-primary start-demo" type="button" :disabled="u || !allowed" @click="start">
            <span aria-hidden="true">▶</span> Auto Demo
          </button>
          <label><input type="checkbox" v-model="loop" /> {{ t('scenario.loop') }}</label>
        </div>
        <div class="small muted">{{ t(allowed ? 'scenario.duration' : 'scenario.access') }}</div>
        <div class="tools-line">
          <div class="seg sm">
            <button type="button" :aria-pressed="!newOnly" @click="newOnly = false">
              {{ t('scenario.allCases') }} · {{ ms.length }}
            </button>
            <button type="button" :aria-pressed="newOnly" @click="newOnly = true">
              {{ t('scenario.newCases') }} · {{ demos.length }}
            </button>
          </div>
          <button type="button" class="btn btn-sm normal" :disabled="u" @click="p(normal)">
            {{ t('scenario.restore') }}
          </button>
        </div>
        <input
          v-model="search"
          class="input"
          type="search"
          :placeholder="t('table.search') + ' · TH-203, AC-201, Pareto'"
          :aria-label="t('table.search')"
        />
        <div class="small muted">{{ t('scenario.switchHint') }}</div>
      </div>
      <div class="drawer-b" :key="newOnly">
        <p v-if="!choices.length" class="small muted">{{ t('scenario.noCases') }}</p>
        <div ref="list" class="sc-list">
          <button
            v-for="e in choices"
            :key="e.id"
            type="button"
            class="sc-item"
            :aria-pressed="c.snapshot?.scenarioId === e.id"
            :disabled="u"
            @click="p(e)"
          >
            <span class="n">{{ String(ms.indexOf(e) + 1).padStart(2, '0') }}</span>
            <b>{{ i(`bms.scenario.${e.id}.label`) }}</b>
            <span>{{ i(`bms.scenario.${e.id}.desc`) }}</span>
          </button>
        </div>
        <div v-if="!search && !newOnly" class="fp-sec">
          <h3>{{ t('scenario.separate') }}</h3>
          <div class="b stack">
            <div class="field">
              <span class="lbl">{{ t('scenario.behavior') }}</span>
              <div class="seg sm">
                <button
                  v-for="e in d"
                  :key="e"
                  type="button"
                  :aria-pressed="c.snapshot?.behavior === e"
                  @click="f(e)"
                >
                  {{ t(`scenario.beh.${e}`) }}
                </button>
              </div>
            </div>
            <div class="small muted">{{ t('scenario.roleNote') }}</div>
          </div>
        </div>
      </div>
    </aside>
  </Teleport>
</template>

<style scoped>
.tour-start label {
  display: flex;
  align-items: center;
  gap: 6px;
  accent-color: var(--accent);
  cursor: pointer;
}
.start-demo {
  flex: 1;
  justify-content: center;
}

.sc-panel {
  z-index: 101;
}
.scrim {
  z-index: 100;
}
.scenario-tools {
  padding: 12px 16px;
  display: grid;
  gap: 9px;
  border-bottom: 1px solid var(--border);
}
.tools-line {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.scenario-tools .input {
  width: 100%;
  min-width: 0;
}
.sc-item {
  flex-shrink: 0;
}
.sc-item[aria-pressed='true'] {
  background: color-mix(in srgb, var(--accent) 8%, var(--surface));
}
.sc-item[aria-pressed='true'] .n {
  color: var(--accent);
  font-weight: 700;
}
@media (max-height: 530px) {
  .sc-panel {
    overflow-y: auto;
  }
  .drawer-b {
    overflow: visible;
  }
  .scenario-tools .small {
    display: none;
  }
}
</style>
