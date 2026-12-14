<script>
function YM() {
  function e() {
    qM.value = !qM.value
    try {
      localStorage.setItem(KM, qM.value ? '1' : '0')
    } catch {}
    JM()
    return qM.value
  }
  function t(t) {
    return !t.ctrlKey || !t.shiftKey || (t.key !== 'D' && t.key !== 'd')
      ? false
      : (t.preventDefault(), e(), true)
  }
  return {
    on: qM,
    toggle: e,
    onKey: t,
  }
}
</script>

<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import AutoDemo from '../bms/AutoDemo.vue'
import BmsAlerts from '../bms/BmsAlerts.vue'
import BmsBanner from '../bms/BmsBanner.vue'
import BmsDialogs from '../bms/BmsDialogs.vue'
import BmsFaceplate from '../bms/BmsFaceplate.vue'
import BmsGroupDialog from '../bms/BmsGroupDialog.vue'
import AppHeader from './AppHeader.vue'
import AppSidebar from './AppSidebar.vue'
import { useI18n } from '../../composables/useI18n.js'
import { useToast } from '../../composables/useToast.js'
import { hasMessage } from '../../i18n/index.js'
import { JM, KM, qM } from '../../lib/demoMode.js'
import { APP_ID } from '../../lib/env.js'
import { useBmsStore, useBmsUiStore } from '../../stores/bms.js'
import { useSessionStore } from '../../stores/session.js'
const t = useRoute()
const n = YM()
const r = useToast()
const i = useSessionStore()
const { menus } = storeToRefs(i)
const { t: s, menuLabel } = useI18n()
const l = computed(() => {
  let e = null
  const n = (r) =>
    r.forEach((r) => {
      const i = r.path
      if (
        i &&
        (i === '/' ? t.path === '/' : t.path === i || t.path.startsWith(i + '/')) &&
        (!e?.path || i.length > e.path.length)
      )
        e = r
      n(r.children)
    })
  n(menus.value)
  return e
})
const u = computed(() => (l.value ? menuLabel(l.value.code, l.value.label) : ''))
const d = computed(() => {
  const e = l.value ? `pageDesc.${l.value.code}` : ''
  return e && hasMessage(e) ? s(e) : ''
})
const f = [
  'bms-overview',
  'floor-plan',
  'floor-plan-3d',
  'hvac',
  'ac-zone',
  'alarm-center',
  'equipment',
  'network',
]
const p = computed(() => f.some((e) => i.can(e)))
const m = useBmsStore()
let h = false
watch(
  p,
  (e) => {
    if (e && !h) {
      m.acquire()
    } else !e && h && m.release()
    h = e
  },
  {
    immediate: true,
  },
)
onBeforeUnmount(() => {
  if (h) m.release()
})
const g = `${APP_ID}:sidebar-collapsed`
const _ = ref(y())
const v = ref(false)
function y() {
  try {
    return localStorage.getItem(g) === '1'
  } catch {
    return false
  }
}
function x() {
  if (window.innerWidth < 1280) v.value = !v.value
  else {
    _.value = !_.value
    try {
      localStorage.setItem(g, _.value ? '1' : '0')
    } catch {}
  }
}
watch(
  () => t.fullPath,
  () => (v.value = false),
)
const tour = ref(null)
const S = useBmsUiStore()
function w(e) {
  if (n.onKey(e)) {
    r.info(n.on.value ? s('demo.on') : s('demo.off'))
  } else e.key === 'Escape' && (v.value ? (v.value = false) : S.escape())
}
const T = ref(true)
let D = null
function O() {
  T.value = true
  if (D) clearTimeout(D)
  D = setTimeout(() => (T.value = false), 1400)
}
watch(() => t.path, O, {
  immediate: true,
})
const k = computed(() => !!l.value && !t.meta.noHead)
const A = computed(() => !!t.meta.bare && !t.meta.scroll)
window.addEventListener('keydown', w)
onBeforeUnmount(() => window.removeEventListener('keydown', w))
</script>

<template>
  <div class="app" :class="{ &quot;nav-open&quot;: v, &quot;nav-collapsed&quot;: _ }">
    <AppSidebar />
    <div class="nav-scrim" @click="v = false"></div>
    <div class="shell">
      <AutoDemo v-if="tour" :loop="tour.loop" @finish="tour = null" />
      <AppHeader v-else @start-demo="tour = { loop: $event }" :title="u" :nav-open="v || !_" :bms="p" @toggle-nav="x" />
      <BmsBanner v-if="p" />
      <main id="main" class="main" :class="{ enter: T, fit: A }" tabindex="-1">
        <div v-if="k" class="page-head">
          <div>
            <h1>{{ u }}</h1>
            <p v-if="d">{{ d }}</p>
          </div>
          <div id="page-actions" class="ml-auto flex items-center gap-2 max-sm:w-full empty:hidden"></div>
        </div>
        <div v-if="t.meta.bare" class="page-body">
          <slot />
        </div>
        <div v-else class="card p-3 sm:p-4">
          <slot />
        </div>
      </main>
    </div>
  </div>
  <template v-if="p">
    <div id="overlay">
      <div
        v-if="S.faceplate &amp;&amp; t.path !== '/monitoring/floor-plan-3d'"
        class="scrim"
        style="background: transparent"
        @click="S.closeFp()"
      ></div>
      <BmsFaceplate />
    </div>
    <BmsGroupDialog />
    <BmsDialogs />
    <BmsAlerts v-if="!tour" />
  </template>
</template>
