<script setup>
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { storeToRefs } from 'pinia'
import { IconChevronDown } from '../icons.js'
import UserMenu from './UserMenu.vue'
import { useI18n } from '../../composables/useI18n.js'
import { uc } from '../../lib/bmsIcons.js'
import { APP_NAME, withBase } from '../../lib/env.js'
import { useBmsStore } from '../../stores/bms.js'
import { $ as Tt, useSessionStore } from '../../stores/session.js'
const { menus } = storeToRefs(useSessionStore())
const { t, menuLabel } = useI18n()
const i = useRoute()
const a = useBmsStore()
const s = computed(() => a.model?.alarmCounts().unacked ?? 0)
const c = Tt()
function l(e) {
  return e ? (e === '/' ? i.path === '/' : i.path === e || i.path.startsWith(e + '/')) : false
}
const u = (e) => e.children.some((e) => l(e.path))
const d = (e) => e.children.some((e) => e.code === 'alarm-center')
watch([() => i.path, menus], () => menus.value.forEach((e) => e.children.length && u(e) && c.open(e.code)), {
  immediate: true,
})
</script>

<template>
  <aside class="sidebar" :aria-label="t('nav.menus')">
    <div class="brandbar">
      <span class="brand-icon">
        <img :src="withBase('/favicon.ico')" alt>
      </span>
      <span class="lbl">
        <b :title="APP_NAME">{{ APP_NAME }}</b>
        <template v-if="/utility monitoring/i.test('Pegasus')"></template>
        <small v-else>Utility Monitoring</small>
      </span>
    </div>
    <nav class="nav">
      <template v-for="e in menus">
        <div
          v-if="e.children.length"
          class="nav-grp"
          :class="{ &quot;is-shut&quot;: !c.isOpen(e.code), &quot;has-active&quot;: u(e) }"
        >
          <button
            type="button"
            class="nav-sec"
            :aria-expanded="c.isOpen(e.code)"
            :aria-controls="`nav-g-${e.code}`"
            @click="c.toggle(e.code)"
          >
            <span class="grow truncate">{{ menuLabel(e.code, e.label) }}</span>
            <span v-if="!c.isOpen(e.code) &amp;&amp; d(e) &amp;&amp; s" class="pill-n" :aria-label="t('alarmCenter.unackedCount', { n: s })">{{ s }}</span>
            <IconChevronDown class="ic nav-chev" aria-hidden="true" />
          </button>
          <div :id="`nav-g-${e.code}`" class="nav-items">
            <template v-for="e in e.children">
              <RouterLink
                v-if="e.path"
                :to="e.path"
                :aria-current="l(e.path) ? 'page' : undefined"
                :title="menuLabel(e.code, e.label)"
              >
                <component :is="uc(e.icon)" class="ic" aria-hidden="true" />
                <span class="lbl truncate">{{ menuLabel(e.code, e.label) }}</span>
                <span v-if="e.code === 'alarm-center' &amp;&amp; s" class="pill-n" :aria-label="t('alarmCenter.unackedCount', { n: s })">{{ s }}</span>
              </RouterLink>
            </template>
          </div>
        </div>
        <RouterLink
          v-else-if="e.path"
          :to="e.path"
          :aria-current="l(e.path) ? 'page' : undefined"
          :title="menuLabel(e.code, e.label)"
        >
          <component :is="uc(e.icon)" class="ic" aria-hidden="true" />
          <span class="lbl truncate">{{ menuLabel(e.code, e.label) }}</span>
        </RouterLink>
      </template>
    </nav>
    <div class="side-foot">
      <UserMenu />
    </div>
  </aside>
</template>
