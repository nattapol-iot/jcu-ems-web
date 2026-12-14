<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { IconLogOut, IconUser } from '../icons.js'
import { useI18n } from '../../composables/useI18n.js'
import { withBase } from '../../lib/env.js'
import { useSessionStore } from '../../stores/session.js'
const t = useSessionStore()
const { user } = storeToRefs(t)
const r = useRouter()
const { t: i } = useI18n()
const a = computed(() => user.value?.name || user.value?.username || '—')
const s = computed(() => a.value.slice(0, 1).toUpperCase())
const c = ref(false)
const root = ref(null)
async function u() {
  c.value = false
  await t.logout()
  await r.push({
    name: 'login',
  })
}
function d(e) {
  if (root.value && !root.value.contains(e.target)) c.value = false
}
onMounted(() => document.addEventListener('click', d))
onBeforeUnmount(() => document.removeEventListener('click', d))
</script>

<template>
  <div v-if="user" ref="root">
    <button
      type="button"
      class="user-btn"
      :aria-expanded="c"
      aria-haspopup="menu"
      :title="a"
      @click="c = !c"
      @keydown.esc="c = false"
    >
      <span class="avatar">
        <img v-if="user.avatarUrl" :src="withBase(user.avatarUrl)" alt>
        <template v-else>{{ s }}</template>
      </span>
      <span class="lbl">
        <b>
          {{ a }}<template v-if="user.nickName"> ({{ user.nickName }})</template>
        </b>
        <small>
          {{ user.positionName ?? user.username }}<template v-if="user.deptName"> · {{ user.deptName }}</template>
        </small>
      </span>
    </button>
    <div
      v-if="c"
      role="menu"
      class="card fixed bottom-16 left-2 z-[95] w-56 overflow-hidden py-1"
      @keydown.esc="c = false"
    >
      <RouterLink
        :to="{ name: 'profile' }"
        role="menuitem"
        class="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-(--text-2) hover:bg-(--accent-weak)"
        @click="c = false"
      >
        <IconUser class="size-4" aria-hidden="true" /> {{ i('user.profile') }}</RouterLink>
      <button
        type="button"
        role="menuitem"
        class="flex w-full items-center gap-2 border-t border-(--border) px-4 py-2 text-left text-sm text-(--text-2) hover:bg-(--accent-weak)"
        @click="u"
      >
        <IconLogOut class="size-4" aria-hidden="true" /> {{ i('user.logout') }}</button>
    </div>
  </div>
</template>
