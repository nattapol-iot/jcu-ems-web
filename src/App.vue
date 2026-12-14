<script setup>
import { computed, onMounted, ref, watchEffect } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import BaseConfirmDialog from './components/base/BaseConfirmDialog.vue'
import BaseToaster from './components/base/BaseToaster.vue'
import AppBootSkeleton from './components/layout/AppBootSkeleton.vue'
import AppLayout from './components/layout/AppLayout.vue'
import AuthLayout from './components/layout/AuthLayout.vue'
import SessionExpiredDialog from './components/layout/SessionExpiredDialog.vue'
import { useI18n } from './composables/useI18n.js'
import { APP_NAME } from './lib/env.js'
import { useSessionStore } from './stores/session.js'
const t = useRoute()
const n = useRouter()
const r = ref(false)
const i = computed(() => (t.meta.layout === 'auth' ? AuthLayout : AppLayout))
const a = useSessionStore()
const { t: s, menuLabel } = useI18n()
function l(e, t) {
  for (let n of e) {
    if (n.code === t) return n
    const e = l(n.children, t)
    if (e) return e
  }
}
watchEffect(() => {
  const { title, menu } = t.meta
  const r = title ? s(title) : menu ? menuLabel(menu, l(a.menus, menu)?.label ?? menu) : ''
  document.title = r ? `${APP_NAME} • ${r}` : APP_NAME
})
onMounted(async () => {
  await n.isReady()
  r.value = true
})
</script>

<template>
  <component v-if="r" :is="i">
    <RouterView />
  </component>
  <AppBootSkeleton v-else />
  <BaseConfirmDialog />
  <BaseToaster />
  <SessionExpiredDialog />
</template>
