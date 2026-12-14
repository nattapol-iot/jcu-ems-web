<script>
var dt = {
    key: 1,
    class: 'small muted flex flex-wrap items-center gap-x-4 gap-y-1 px-4 pt-3',
    role: 'note',
  },
  pt = {
    class: 'inline-flex items-center gap-1.5',
  },
  mt = {
    class: 'tbl-wrap mt-2',
  },
  Qt = 'alarm-center'
</script>

<script setup>
import AlarmTrends from './AlarmTrends.vue'
import AlarmSummary from './AlarmSummary.vue'
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import BaseAlert from '../components/base/BaseAlert.vue'
import BaseExportMenu from '../components/base/BaseExportMenu.vue'
import BasePagination from '../components/base/BasePagination.vue'
import BmsChip from '../components/bms/BmsChip.vue'
import BmsSeverityChip from '../components/bms/BmsSeverityChip.vue'
import BmsSkeleton from '../components/bms/BmsSkeleton.vue'
import BmsSortTh from '../components/crud/BmsSortTh.vue'
import {
  IconBell,
  IconCheck,
  IconCheckCircle,
  IconChevronDown,
  IconChevronUp,
  IconInfo,
  IconLock,
  IconPin,
  IconSearch_ as IconSearch,
  IconWarn,
} from '../components/icons.js'
import { useBmsActions } from '../composables/useBmsActions.js'
import { useI18n } from '../composables/useI18n.js'
import { usePager } from '../composables/usePager.js'
import {
  K as v,
  P as fe,
  Se as me,
  W as b,
  c as pe,
  fe as y,
  ge as he,
  pe as ue,
  w as de,
} from '../lib/bms.js'
import { buildExportTable, downloadExport } from '../lib/export.js'
import { useBms, usePermission } from '../stores/bms.js'
const { t } = useI18n()
const { can } = usePermission()
const k = useBmsActions()
const en = useRoute()
const { model, snapshot, error, retryable, store, bt: rn, tk, floorName, areaName, devLabel } = useBms()
const P = ref('current')
const F = ref('')
const I = ref('')
const L = ref('')
const R = ref('')
const z = ref('')
const B = ref('')
const V = ref({
  key: 'severity',
  order: 'desc',
})
const H = ref(new Set())
const U = ref(new Set())
const W = ref(false)
watch(
  () => en.query,
  (e) => {
    if (e.tab === 'trends' || e.status === 'active' || e.sev != null || e.ack != null || e.q != null) {
      P.value = e.tab === 'trends' ? 'trends' : e.tab === 'all' ? 'all' : 'current'
      F.value = typeof e.q == 'string' ? e.q : ''
      I.value = typeof e.sev == 'string' ? e.sev : ''
      R.value = typeof e.ack == 'string' ? e.ack : ''
      L.value = e.status === 'active' ? 'active' : ''
      z.value = ''
      B.value = ''
    }
  },
  {
    immediate: true,
  },
)
const G = computed(() => can(Qt, 'edit'))
const cn = computed(() => model.value?.alarmCounts())
const K = computed(() => snapshot.value?.alarms ?? [])
const ln = computed(() => model.value?.currentAlarms() ?? [])
const un = computed(() =>
  ['critical', 'alarm', 'warning'].map((e) => ({
    value: e,
    label: tk(`bms.severity.${e}`),
  })),
)
const dn = computed(() =>
  [...he, 'comm'].map((e) => ({
    value: e,
    label: tk(`bms.system.${e}`),
  })),
)
const q = (e) => rn(e.message)
const J = (e) => `${floorName(e.floorId)} · ${e.areaId ? areaName(e.areaId) : tk('bms.system.comm')}`
const fn = (e, t_) => [e.deviceId, q(e), J(e), devLabel(e.deviceId)].some((e) => e.toLowerCase().includes(t_))
const Y = computed(() => {
  const e = F.value.trim().toLowerCase()
  const t_2 = (P.value === 'current' ? ln.value : K.value).filter(
    (t_3) =>
      (!I.value || t_3.severity === I.value) &&
      (!L.value || (L.value === 'active' ? t_3.active : !t_3.active)) &&
      (!R.value || (R.value === 'acked' ? t_3.acked : !t_3.acked)) &&
      (!z.value || t_3.system === z.value) &&
      (!B.value || t_3.floorId === B.value) &&
      (!e || fn(t_3, e)),
  )
  const n = V.value
  const r = n
    ? {
        severity: (e) => me[e.severity],
        startTs: (e) => v(e.startTs) ?? 0,
        deviceId: (e) => e.deviceId,
        state: (e) => !!e.active * 2 + +!e.acked,
      }[n.key]
    : void 0
  const i = n?.order === 'asc' ? 1 : -1
  return [...t_2].sort((e, t_4) => {
    if (r) {
      const n = r(e)
      const a = r(t_4)
      if (n !== a) return (n > a ? 1 : -1) * i
    }
    return (v(t_4.startTs) ?? 0) - (v(e.startTs) ?? 0)
  })
})
const X = computed(() => {
  const e = new Map(K.value.map((e) => [e.id, e]))
  const t_5 = F.value.trim().toLowerCase()
  return (snapshot.value?.events ?? [])
    .map((t_6) => ({
      e: t_6,
      a: e.get(t_6.alarmId),
    }))
    .filter((e) => !!e.a && (!B.value || e.a.floorId === B.value) && (!t_5 || fn(e.a, t_5)))
    .slice(0, 300)
})
function Z(e) {
  const t_7 = V.value
  V.value =
    t_7?.key === e
      ? {
          key: e,
          order: t_7.order === 'desc' ? 'asc' : 'desc',
        }
      : {
          key: e,
          order: e === 'deviceId' ? 'asc' : 'desc',
        }
}
watch(() => snapshot.value?.scenarioAt, (at, prior) => {
  if (!prior || !at) return
  const id = snapshot.value.scenarioId
  if (['triage', 'coolingWater', 'repeatAlarm'].includes(id)) {
    mn()
    P.value = id === 'repeatAlarm' ? 'trends' : 'current'
  }
})
const pn = computed(() => !!(F.value || I.value || L.value || R.value || z.value || B.value))
function mn() {
  F.value = ''
  I.value = ''
  L.value = ''
  R.value = ''
  z.value = ''
  B.value = ''
}
const hn = computed(() => fe(v(snapshot.value?.at) ?? Date.now()))
const gn = (e) => {
  const t_8 = v(e) ?? 0
  return t_8 >= hn.value ? b(t_8) : ue(t_8)
}
const _n = (e) => !!de[e.deviceId]?.type.startsWith('fire')
const Q = computed(() => Y.value.filter((e) => !e.acked && H.value.has(e.id)).map((e) => e.id))
function vn(e, t_9) {
  const n = new Set(H.value)
  if (t_9) {
    n.add(e)
  } else n.delete(e)
  H.value = n
}
function yn(e) {
  const t_10 = new Set(U.value)
  if (!t_10.delete(e)) t_10.add(e)
  U.value = t_10
}
async function bn(e) {
  if (e.length && G.value) {
    W.value = true
    try {
      if (await k.ackFlow(e)) H.value = new Set()
    } finally {
      W.value = false
    }
  }
}
const xn = computed(() => [
  {
    key: 'severity',
    label: t('alarmCenter.col.severity'),
    exportValue: (e) => tk(`bms.severity.${e.severity}`),
  },
  {
    key: 'startTs',
    label: t('alarmCenter.col.time'),
    exportValue: (e) => y(v(e.startTs)),
  },
  {
    key: 'deviceId',
    label: t('alarmCenter.col.tag'),
    exportValue: (e) => `${e.deviceId} (${J(e)})`,
  },
  {
    key: 'message',
    label: t('alarmCenter.col.message'),
    exportValue: q,
  },
  {
    key: 'state',
    label: t('alarmCenter.col.state'),
    exportValue: (e) =>
      `${e.active ? t('alarmCenter.state.active') : t('alarmCenter.state.rtn')} / ${e.acked ? t('alarmCenter.acked') : t('alarmCenter.unacked')}`,
  },
])
const Sn = computed(() => [
  {
    key: 'ts',
    label: t('alarmCenter.col.time'),
    exportValue: (e) => y(v(e.e.ts)),
  },
  {
    key: 'kind',
    label: t('alarmCenter.col.event'),
    exportValue: (e) => tk(`alarmCenter.event.${e.e.kind}`),
  },
  {
    key: 'severity',
    label: t('alarmCenter.col.severity'),
    exportValue: (e) => tk(`bms.severity.${e.a.severity}`),
  },
  {
    key: 'tag',
    label: 'Tag',
    exportValue: (e) => e.a.deviceId,
  },
  {
    key: 'loc',
    label: t('alarmCenter.col.area'),
    exportValue: (e) => J(e.a),
  },
  {
    key: 'message',
    label: t('alarmCenter.col.message'),
    exportValue: (e) => q(e.a),
  },
  {
    key: 'by',
    label: t('alarmCenter.col.by'),
    exportValue: (e) => e.e.by ?? t('alarmCenter.system'),
  },
])
function Cn(e) {
  if (P.value === 'history') {
    downloadExport(buildExportTable(t('alarmCenter.tab.historyTitle'), Sn.value, X.value), e)
  } else downloadExport(buildExportTable(t('menu.alarm-center'), xn.value, Y.value), e)
}
const wn = computed(() => P.value !== 'history' && Y.value.some((e) => _n(e) && !e.acked))
const Tn = computed(() => P.value === 'current' && !pn.value)
const En = () => [P.value, F.value, I.value, L.value, R.value, z.value, B.value, V.value]
const Dn = usePager(Y, {
  resetOn: En,
})
const On = usePager(X, {
  resetOn: En,
})
const $ = computed(() => (P.value === 'history' ? On : Dn))
</script>

<template>
  <div class="pg-fit">
    <BaseAlert
      v-if="error &amp;&amp; !snapshot"
      :message="error"
      :retryable="retryable"
      :keeps-input="false"
      class="mb-3"
      @retry="store.refresh()"
    />
    <section class="card fill fill-auto">
      <div class="tabs flex-wrap" role="tablist">
        <button type="button" role="tab" :aria-selected="P === 'current'" @click="P = 'current'">
          {{ t('alarmCenter.tab.currentLabel') }} <span class="badge" :class="{ alarm: cn?.unacked }">{{ ln.length }}</span>
        </button>
        <button type="button" role="tab" :aria-selected="P === 'all'" @click="P = 'all'">
          {{ t('alarmCenter.tab.allLabel') }} <span class="badge">{{ K.length }}</span>
        </button>
        <button type="button" role="tab" :aria-selected="P === 'history'" @click="P = 'history'">
          {{ t('alarmCenter.tab.historyLabel') }} <span class="badge">{{ snapshot?.events.length ?? 0 }}</span>
        </button>
        <button type="button" role="tab" :aria-selected="P === 'trends'" @click="P = 'trends'">
          {{ t('alarmCenter.trends') }}
        </button>
      </div>
      <div class="filters">
        <div class="field">
          <label for="al-q">{{ t('table.search') }}</label>
          <div class="input-icon">
            <IconSearch class="ic" aria-hidden="true" />
            <input
              v-model="F"
              id="al-q"
              class="input"
              :placeholder="t('alarmCenter.searchPlaceholder')"
              autocomplete="off"
            >
          </div>
        </div>
        <template v-if="P === 'history'"></template>
        <template v-else>
          <div class="field">
            <label for="al-sev">{{ t('alarmCenter.filter.severity') }}</label>
            <select v-model="I" id="al-sev" class="select">
              <option value>{{ t('alarmCenter.filter.allLevels') }}</option>
              <option v-for="e in un" :key="e.value" :value="e.value">{{ e.label }}</option>
            </select>
          </div>
          <div class="field">
            <label for="al-state">{{ t('alarmCenter.filter.state') }}</label>
            <select v-model="L" id="al-state" class="select">
              <option value>{{ t('alarmCenter.filter.all') }}</option>
              <option value="active">Active</option>
              <option value="rtn">{{ t('alarmCenter.state.rtn') }}</option>
            </select>
          </div>
          <div class="field">
            <label for="al-ack">{{ t('alarmCenter.filter.ack') }}</label>
            <select v-model="R" id="al-ack" class="select">
              <option value>{{ t('alarmCenter.filter.all') }}</option>
              <option value="unacked">{{ t('alarmCenter.unacked') }}</option>
              <option value="acked">{{ t('alarmCenter.acked') }}</option>
            </select>
          </div>
          <div class="field">
            <label for="al-type">{{ t('alarmCenter.filter.system') }}</label>
            <select v-model="z" id="al-type" class="select">
              <option value>{{ t('equipment.filter.allTypes') }}</option>
              <option v-for="e in dn" :key="e.value" :value="e.value">{{ e.label }}</option>
            </select>
          </div>
        </template>
        <div class="field">
          <label for="al-floor">{{ t('alarmCenter.filter.floor') }}</label>
          <select v-model="B" id="al-floor" class="select">
            <option value>{{ t('alarmCenter.filter.allFloors') }}</option>
            <option v-for="e in pe" :key="e.id" :value="e.id">{{ e.name }}</option>
          </select>
        </div>
        <div v-if="P !== 'trends'" class="right flex flex-wrap items-center gap-2">
          <template v-if="P === 'history'"></template>
          <template v-else>
            <template v-if="G"></template>
            <span v-else class="small muted inline-flex items-center gap-1">
              <IconLock class="size-3" aria-hidden="true" />{{ t('alarmCenter.noAckPermission') }}</span>
            <button type="button" class="btn btn-primary" :disabled="!G || !Q.length || W" @click="bn(Q)">
              <IconCheck class="ic" aria-hidden="true" />{{ t('alarmCenter.ackSelected', { n: Q.length }) }}</button>
          </template>
          <BaseExportMenu :disabled="P === 'history' ? !X.length : !Y.length" @export="Cn" />
        </div>
      </div>
      <AlarmTrends v-if="P === 'trends'" :key="en.query.days" :initial-range="en.query.days === '30' ? 30 : 7" :rows="Y" :at="snapshot?.at" :message="q" />
      <template v-else>
      <AlarmSummary
        v-if="snapshot"
        v-model="I"
        :rows="P === 'history' ? X : Y"
        :history="P === 'history'"
        :levels="un"
      />
      <div v-if="wn" class="note warn mx-4 mt-3">
        <IconInfo class="ic" aria-hidden="true" />
        <div>{{ t('alarmCenter.fireNote') }}</div>
      </div>
      <template v-if="P === 'history'"></template>
      <div v-else class="small muted flex flex-wrap items-center gap-x-4 gap-y-1 px-4 pt-3" role="note">
        <span class="inline-flex items-center gap-1.5">
          {{ t('alarmCenter.legend.event') }} <BmsChip tone="alarm" :icon="IconWarn" :label="t('alarmCenter.state.active')" />
          <span class="mono">Active</span>
          <BmsChip tone="ok" :icon="IconCheckCircle" :label="t('alarmCenter.state.rtn')" />
          <span class="mono">RTN</span>
        </span>
        <span class="inline-flex items-center gap-1.5">
          {{ t('alarmCenter.legend.ack') }} <BmsChip tone="alarm" :icon="IconBell" :label="t('alarmCenter.unacked')" />
          <span class="mono">Unack</span>
          <BmsChip tone="plain" :icon="IconCheck" :label="t('alarmCenter.acked')" />
          <span class="mono">Ack</span>
        </span>
        <span>{{ t('alarmCenter.legend.note') }}</span>
      </div>
      <div class="tbl-wrap mt-2">
        <template v-if="snapshot">
          <template v-if="P === 'history'">
            <table v-if="X.length" class="tbl">
              <thead>
                <tr>
                  <th v-for="e in Sn" :key="e.key">
                    <span class="th">{{ e.label }}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="n in On.paged.value"
                  :key="`${n.e.alarmId}:${n.e.kind}:${n.e.ts}`"
                  class="clickable"
                  tabindex="0"
                  @click="k.alarmLocate(n.a.id)"
                  @keydown.enter="k.alarmLocate(n.a.id)"
                >
                  <td class="mono small whitespace-nowrap">{{ y(v(n.e.ts)) }}</td>
                  <td>
                    <BmsChip
                      v-if="n.e.kind === 'raise'"
                      :tone="n.a.severity === 'warning' ? 'warn' : 'alarm'"
                      :icon="IconWarn"
                      :label="t('alarmCenter.event.raise')"
                    />
                    <BmsChip
                      v-else-if="n.e.kind === 'rtn'"
                      tone="ok"
                      :icon="IconCheckCircle"
                      :label="t('alarmCenter.event.rtn')"
                    />
                    <BmsChip v-else tone="plain" :icon="IconCheck" :label="t('alarmCenter.event.ack')" />
                  </td>
                  <td>
                    <BmsSeverityChip :severity="n.a.severity" />
                  </td>
                  <td class="tagcell">{{ n.a.deviceId }}</td>
                  <td class="whitespace-nowrap">{{ J(n.a) }}</td>
                  <td>{{ q(n.a) }}</td>
                  <td>
                    <span v-if="n.e.by">{{ n.e.by }}</span>
                    <span v-else class="muted">{{ t('alarmCenter.system') }}</span>
                  </td>
                </tr>
              </tbody>
            </table>
            <div v-else class="empty">
              <b>{{ t('alarmCenter.emptyHistory') }}</b>
            </div>
          </template>
          <template v-else>
            <table v-if="Y.length" class="tbl">
              <thead>
                <tr>
                  <th class="cb">
                    <span class="sr-only">{{ t('alarmCenter.selectCol') }}</span>
                  </th>
                  <BmsSortTh sort-key="severity" label="Severity" :sort="V" @sort="Z" />
                  <BmsSortTh sort-key="startTs" :label="t('alarmCenter.col.time')" :sort="V" @sort="Z" />
                  <BmsSortTh sort-key="deviceId" :label="t('alarmCenter.col.tag')" :sort="V" @sort="Z" />
                  <th>
                    <span class="th">{{ t('alarmCenter.col.message') }}</span>
                  </th>
                  <BmsSortTh sort-key="state" :label="t('alarmCenter.col.state')" :sort="V" @sort="Z" />
                  <th>
                    <span class="th">{{ t('alarmCenter.col.actions') }}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                <template v-for="r in Dn.paged.value">
                  <tr
                    :class="[{ &quot;r-unack&quot;: !r.acked, &quot;r-rtn&quot;: !r.active, &quot;is-open&quot;: U.has(r.id) }, 'clickable']"
                    tabindex="0"
                    @click="k.alarmLocate(r.id)"
                    @keydown.enter.self="k.alarmLocate(r.id)"
                  >
                    <td class="cb" @click.stop="">
                      <template v-if="r.acked"></template>
                      <input
                        v-else
                        type="checkbox"
                        :checked="H.has(r.id)"
                        :disabled="!G"
                        :aria-label="t('alarmCenter.select', { tag: r.deviceId })"
                        @change="vn(r.id, $event.target.checked)"
                      >
                    </td>
                    <td>
                      <BmsSeverityChip :severity="r.severity" />
                    </td>
                    <td class="mono small whitespace-nowrap">
                      <time :datetime="r.startTs" :title="y(v(r.startTs))">{{ gn(r.startTs) }}</time>
                    </td>
                    <td>
                      <b class="mono">{{ r.deviceId }}</b>
                      <div class="small muted">{{ J(r) }}</div>
                    </td>
                    <td>
                      {{ q(r) }} <span v-if="model?.alarmUnconfirmed(r)" class="unc-tag ml-1" :title="t('alarmCenter.unconfirmedHint')">{{ t('alarmCenter.unconfirmed') }}</span>
                    </td>
                    <td>
                      <div class="flex flex-wrap gap-1">
                        <BmsChip
                          v-if="r.active"
                          :tone="r.severity === 'warning' ? 'warn' : 'alarm'"
                          :icon="IconWarn"
                          :label="t('alarmCenter.state.active')"
                        />
                        <BmsChip
                          v-else
                          tone="ok"
                          :icon="IconCheckCircle"
                          :label="`${t('alarmCenter.state.rtn')} ${b(v(r.rtnTs))}`"
                          :title="y(v(r.rtnTs))"
                        />
                        <BmsChip
                          v-if="r.acked"
                          tone="plain"
                          :icon="IconCheck"
                          :label="t('alarmCenter.acked')"
                          :title="`${r.ackBy ?? ''} · ${y(v(r.ackTs))}`"
                        />
                        <BmsChip v-else tone="alarm" :icon="IconBell" :label="t('alarmCenter.unacked')" />
                      </div>
                    </td>
                    <td class="whitespace-nowrap" @click.stop="">
                      <span class="inline-flex items-center gap-1">
                        <template v-if="r.acked"></template>
                        <button
                          v-else
                          type="button"
                          class="btn btn-sm"
                          :disabled="!G || W"
                          :title="G ? undefined : t('alarmCenter.noAckPermission')"
                          @click="bn([r.id])"
                        >
                          <IconCheck class="ic" aria-hidden="true" />{{ t('alarmCenter.ack') }}</button>
                        <button
                          type="button"
                          class="icon-btn"
                          :aria-label="t('alarmCenter.locate')"
                          :title="t('alarmCenter.locate')"
                          @click="k.alarmLocate(r.id)"
                        >
                          <IconPin class="ic ic-sm" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          class="btn btn-sm btn-ghost"
                          :aria-expanded="U.has(r.id)"
                          :aria-label="t('alarmCenter.details')"
                          :title="t('alarmCenter.details')"
                          @click="yn(r.id)"
                        >
                          <IconChevronUp v-if="U.has(r.id)" class="ic" aria-hidden="true" />
                          <IconChevronDown v-else class="ic" aria-hidden="true" />
                        </button>
                      </span>
                    </td>
                  </tr>
                  <tr v-if="U.has(r.id)">
                    <td></td>
                    <td colspan="6">
                      <dl class="kv py-1">
                        <dt>{{ t('alarmCenter.detail.start') }}</dt>
                        <dd class="mono">{{ y(v(r.startTs)) }}</dd>
                        <dt>{{ t('alarmCenter.filter.state') }}</dt>
                        <dd>
                          {{ r.active ? t('alarmCenter.detail.activeNow') : t('alarmCenter.detail.rtnAt', { time: y(v(r.rtnTs)) }) }} <template v-if="model?.alarmUnconfirmed(r)">
                            · <span class="unc-tag">{{ t('alarmCenter.unconfirmed') }}</span> {{ t('alarmCenter.unconfirmedHint') }}</template>
                        </dd>
                        <dt>{{ t('alarmCenter.detail.ack') }}</dt>
                        <dd>
                          <template v-if="r.acked">
                            {{ t('alarmCenter.detail.ackedBy', { name: r.ackBy ?? '', time: y(v(r.ackTs)) }) }} <span class="muted">({{ t('alarmCenter.detail.ackNote') }})</span>
                          </template>
                          <template v-else>{{ t('alarmCenter.unacked') }}</template>
                        </dd>
                        <dt>{{ t('alarmCenter.detail.device') }}</dt>
                        <dd>
                          <span class="mono">{{ r.deviceId }}</span> · {{ devLabel(r.deviceId) }} · {{ tk(`bms.system.${r.system}`) }}</dd>
                        <dt>{{ t('alarmCenter.col.area') }}</dt>
                        <dd>{{ J(r) }}</dd>
                        <template v-if="_n(r)">
                          <dt>Fire</dt>
                          <dd>{{ t('alarmCenter.detail.fireNote') }}</dd>
                        </template>
                      </dl>
                    </td>
                  </tr>
                </template>
              </tbody>
            </table>
            <div v-else-if="Tn" class="empty">
              <IconCheckCircle class="ic" aria-hidden="true" />
              <b>{{ t('alarmCenter.emptyCurrentTitle') }}</b>
              <span>{{ t('alarmCenter.emptyCurrent') }}</span>
            </div>
            <div v-else class="empty">
              <IconSearch class="ic" aria-hidden="true" />
              <b>{{ t('alarmCenter.emptyFiltered') }}</b>
              <button type="button" class="btn" @click="mn">{{ t('equipment.clearFilters') }}</button>
            </div>
          </template>
        </template>
        <BmsSkeleton v-else layout="table" :rows="8" :cols="7" />
      </div>
      <BasePagination
        v-if="(P === 'history' ? X : Y).length"
        :meta="$.meta.value"
        @change="$.setPage"
        @page-size="$.setSize"
      />
      <div class="tbl-foot">
        {{ P === 'history' ? t('alarmCenter.footHistory', { n: X.length }) : t('alarmCenter.footCount', { n: Y.length }) }} · {{ t('bms.timezone') }} <span class="right">{{ t('alarmCenter.footHint') }}</span>
      </div>
      </template>
    </section>
  </div>
</template>
