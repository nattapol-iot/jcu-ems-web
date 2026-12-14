<script setup>
import { computed, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BmsScenarioPanel from '../bms/BmsScenarioPanel.vue'
import { IconAlarm, IconBell, IconFire, IconFlask, IconInfo, IconNetwork, IconPanel, IconWarn } from '../icons.js'
import LanguageMenu from './LanguageMenu.vue'
import ThemeToggle from './ThemeToggle.vue'
import UserGuidePanel from './UserGuidePanel.vue'
import { useI18n } from '../../composables/useI18n.js'
import { G as zt, K as Rt, ae as $t, e as Vt, x as qt } from '../../lib/bms.js'
import { useBmsStore, useBmsUiStore } from '../../stores/bms.js'
defineProps({
  title: {},
  navOpen: {
    type: Boolean,
  },
  bms: {
    type: Boolean,
  },
})
const emit = defineEmits(['toggleNav', 'startDemo'])
const n = emit
const { t, locale } = useI18n()
const guideOpen = ref(false)
const guideLabel = computed(
  () => ({ th: 'คู่มือการใช้งาน', en: 'User guide', ja: 'ユーザーガイド' })[locale.value] || 'User guide',
)
const i = useRouter()
const a = useBmsStore()
const s = computed(() => a.snapshot?.gateway ?? null)
const c = computed(() => a.model?.alarmCounts() ?? null)
const l = computed(
  () => Object.values(a.snapshot?.paths ?? {}).filter((e) => e.id !== qt.id && e.ownDown).length,
)
const u = computed(() => zt(Rt(s.value?.connected ? a.snapshot?.at : s.value?.lastSeen)))
const d = useBmsUiStore()
const f = useRoute()
const p = computed(() => (f.path === '/monitoring/floor-plan' ? $t[d.floor.id]?.name : ''))
const m = computed(() => (s.value?.connected ? (l.value ? 'warn' : 'ok') : 'off'))
const h = computed(() => !!c.value && c.value.critical + c.value.alarm + c.value.warning > 0)
function g(e) {
  i.push({
    path: '/monitoring/alarm-center',
    query: e,
  })
}
</script>

<template>
  <header class="topbar">
    <button
      class="icon-btn ghost"
      type="button"
      :aria-label="t('nav.toggleMenu')"
      :aria-expanded="navOpen"
      @click="n('toggleNav')"
    >
      <IconPanel class="ic" aria-hidden="true" />
    </button>
    <span class="tb-sep"></span>
    <nav class="crumbs" aria-label="Breadcrumb">
      <span class="tb-hide-sm">{{ Vt.name }}</span>
      <span v-if="title" class="tb-hide-sm" aria-hidden="true">›</span>
      <b>{{ title }}</b>
      <template v-if="p">
        <span aria-hidden="true">›</span>
        <span>{{ p }}</span>
      </template>
    </nav>
    <span v-if="true &amp;&amp; bms" class="sim-badge tb-hide-md" :title="t('topbar.simulatedHint')">
      <IconFlask class="size-3" aria-hidden="true" />{{ t('topbar.simulated') }}</span>
    <div class="ml-auto tb-group">
      <template v-if="bms &amp;&amp; s &amp;&amp; c">
        <RouterLink
          class="net-pill"
          :class="`is-${m}`"
          to="/monitoring/network"
          :title="`${s.name} — ${s.connected ? t('topbar.connected') : t('topbar.disconnected')}`"
        >
          <span class="net-ic">
            <IconNetwork class="ic" aria-hidden="true" />
            <i class="net-dot"></i>
          </span>
          <span class="net-tx tb-hide-tab">
            <b>EMS network</b>
            <small>
              <template v-if="s.connected">{{ l ? t('topbar.pathsDown', { n: l }) : t('topbar.connected') }}</template>
              <template v-else>{{ t('topbar.disconnected') }}</template>
              <span class="mono tb-hide-md"> · {{ u }}</span>
            </small>
          </span>
        </RouterLink>
        <div v-if="h" class="sev-chips" role="group" :aria-label="t('topbar.alarmSummary')">
          <button
            v-if="c.critical"
            type="button"
            class="sev-chip is-crit"
            :title="t('bms.severity.critical')"
            @click="g({ sev: 'critical' })"
          >
            <IconFire class="ic" aria-hidden="true" />
            <span class="n">{{ c.critical }}</span>
            <span class="tb-hide-md">Critical</span>
          </button>
          <button
            v-if="c.alarm"
            type="button"
            class="sev-chip is-alarm"
            :title="t('bms.severity.alarm')"
            @click="g({ sev: 'alarm' })"
          >
            <IconAlarm class="ic" aria-hidden="true" />
            <span class="n">{{ c.alarm }}</span>
            <span class="tb-hide-md">{{ t('bms.severity.alarm') }}</span>
          </button>
          <button
            v-if="c.warning"
            type="button"
            class="sev-chip is-warn"
            :title="t('bms.severity.warning')"
            @click="g({ sev: 'warning' })"
          >
            <IconWarn class="ic" aria-hidden="true" />
            <span class="n">{{ c.warning }}</span>
            <span class="tb-hide-md">{{ t('bms.severity.warning') }}</span>
          </button>
        </div>
        <button
          type="button"
          class="bell-btn"
          :class="{ has: c.unacked }"
          :title="c.unacked ? `${t('alarmCenter.unacked')}: ${c.unacked}` : t('topbar.noUnacked')"
          :aria-label="c.unacked ? `${t('alarmCenter.unacked')}: ${c.unacked}` : t('topbar.noUnacked')"
          @click="g(c.unacked ? { ack: 'unacked' } : {})"
        >
          <IconBell class="ic" aria-hidden="true" />
          <span v-if="c.unacked" class="bell-n">{{ c.unacked > 99 ? '99+' : c.unacked }}</span>
        </button>
        <button
          type="button"
          class="btn btn-sm scenario-trigger"
          :aria-label="t('scenario.title')"
          :title="t('scenario.title')"
          :aria-expanded="d.scenarioOpen"
          aria-haspopup="dialog"
          @click="guideOpen = false; d.scenarioOpen = true"
        >
          <IconFlask class="ic" aria-hidden="true" />
          <span class="tb-hide-sm">Scenario</span>
        </button>
      </template>
      <button
        type="button"
        class="btn btn-sm"
        :title="guideLabel"
        :aria-label="guideLabel"
        aria-haspopup="dialog"
        :aria-expanded="guideOpen"
        @click="guideOpen = !guideOpen"
      >
        <IconInfo class="ic" aria-hidden="true" />
        <span class="tb-hide-md">{{ guideLabel }}</span>
      </button>
      <LanguageMenu />
      <ThemeToggle />
    </div>
  </header>
  <BmsScenarioPanel v-if="d.scenarioOpen" @start="emit('startDemo', $event)" @close="d.scenarioOpen = false" />
  <UserGuidePanel v-if="guideOpen" @close="guideOpen = false" />
</template>
