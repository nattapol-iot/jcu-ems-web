<script>
var F = {
    value: '',
  },
  z = {
    class: 'mono muted',
  }
</script>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { acOpsApi } from '../api/acOps.js'
import { errorMessage } from '../api/error.js'
import BaseAlert from '../components/base/BaseAlert.vue'
import AcOpsTable from '../components/common/AcOpsTable.vue'
import { IconLock, IconPower, IconPowerOff, IconSettings } from '../components/icons.js'
import { useConfirm } from '../composables/useConfirm.js'
import { useI18n } from '../composables/useI18n.js'
import { useToast } from '../composables/useToast.js'
import { w as ie } from '../lib/bms.js'
import { useAcopsStore } from '../stores/acops.js'
import { useBms, usePermission } from '../stores/bms.js'
const { t } = useI18n()
const { can } = usePermission()
const G = useToast()
const { confirm } = useConfirm()
const K = useAcopsStore()
const { snapshot } = useBms()
onMounted(() => void K.load())
const J = ref('')
const Y = ref([])
const X = ref(null)
const Z = ref(false)
const Q = computed(() => can('ac-zone', 'edit'))
const de = (e) => !!snapshot.value?.devices[e]?.values.power
const fe = (e) =>
  e.acs.filter((e) => snapshot.value?.alarms.some((t_) => t_.deviceId === e && t_.active)).length
function pe(e) {
  const t_2 = K.state?.rotations.find((t_3) => t_3.active && t_3.zones.includes(e))
  if (!t_2) return null
  const n = (t_2.zones.indexOf(e) - t_2.pos + t_2.zones.length) % t_2.zones.length
  return {
    rs: t_2.id,
    run: n < t_2.run,
  }
}
const me = computed(() =>
  (K.state?.zones ?? [])
    .filter((e) => e.active && (!J.value || e.acs.some((e) => ie[e]?.floorId === J.value)))
    .map((e) => ({
      z: e,
      run: e.acs.filter(de).length,
      alarms: fe(e),
      role: pe(e.id),
      last: K.state?.lastCmd[e.id] ?? '',
    })),
)
const he = computed(() => [
  {
    key: '#',
    label: '#',
    num: true,
    plain: true,
  },
  {
    key: 'id',
    label: t('acops.col.zone'),
    text: (e) => e.z.id,
    cls: 'tagcell',
  },
  {
    key: 'name',
    label: t('acops.col.zoneName'),
    text: (e) => e.z.name,
  },
  {
    key: 'acs',
    label: t('acops.col.acGroups'),
    text: (e) => e.z.acs.join(', '),
    cls: 'mono small',
  },
  {
    key: 'run',
    label: 'Running',
    num: true,
    text: (e) => e.run,
  },
  {
    key: 'alarms',
    label: 'Alarms',
    num: true,
    text: (e) => e.alarms,
  },
  {
    key: 'rs',
    label: 'Rotation',
    text: (e) => e.role?.rs ?? '—',
  },
  {
    key: 'role',
    label: 'Role',
    text: (e) => (e.role ? (e.role.run ? 'Run' : 'Standby') : '—'),
  },
  {
    key: 'last',
    label: t('acops.col.lastCmd'),
    text: (e) => e.last || '—',
    cls: 'small',
  },
])
async function $(e, t_4) {
  if (Y.value.length) {
    Z.value = true
    try {
      const n = await acOpsApi.zoneCommand(Y.value, e, t_4)
      const r = n.zones.reduce((e, t_5) => e + t_5.sent, 0)
      const i = n.zones.reduce((e, t_6) => e + t_6.total, 0)
      if (r < i) {
        G.error(
          t('acops.zone.partial', {
            label: t_4,
            n: n.zones.length,
            sent: r,
            total: i,
          }),
        )
      } else
        G.success(
          t('acops.zone.sent', {
            label: t_4,
            n: n.zones.length,
            sent: r,
          }),
        )
      X.value = null
      await K.load()
    } catch (e) {
      G.error(errorMessage(e))
    } finally {
      Z.value = false
    }
  }
}
async function ge() {
  if (
    await confirm(
      t('acops.zone.stopConfirm', {
        n: Y.value.length,
        zones: Y.value.join(', '),
      }),
    )
  )
    await $(
      {
        power: false,
      },
      'Zone stop',
    )
}
</script>

<template>
  <div class="pg-fit">
    <BaseAlert
      v-if="K.error"
      :message="errorMessage(K.error)"
      :keeps-input="false"
      class="mb-3"
      @retry="K.load()"
    />
    <section v-if="X" class="card ao-ed">
      <div class="card-h">
        <h2>
          <IconSettings class="ic ic-sm" aria-hidden="true" />{{ t('acops.zone.mfTitle', { n: Y.length }) }}</h2>
      </div>
      <div class="ao-form">
        <div class="field">
          <label for="zc-mode">Mode</label>
          <select v-model="X.mode" id="zc-mode" class="select">
            <option value="cool">Cool</option>
            <option value="fan">Fan</option>
            <option value="auto">Auto</option>
          </select>
        </div>
        <div class="field">
          <label for="zc-fan">Fan speed</label>
          <select v-model="X.fan" id="zc-fan" class="select">
            <option value="low">Low</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>
      <div class="ao-foot">
        <button type="button" class="btn" @click="X = null">{{ t('common.cancel') }}</button>
        <button type="button" class="btn btn-primary" :disabled="Z" @click="$({ mode: X.mode, fan: X.fan }, `Mode ${X.mode} / Fan ${X.fan}`)">{{ t('acops.sendCmd') }}</button>
      </div>
    </section>
    <section class="card fill fill-auto">
      <template v-if="Q"></template>
      <div v-else class="note lock ao-lock">
        <IconLock class="ic" aria-hidden="true" />
        <div>{{ t('acops.lock.control') }}</div>
      </div>
      <AcOpsTable
        :title="t('menu.ac-zone')"
        :columns="he"
        :rows="me"
        :row-key="e => e.z.id"
        select="multi"
        :total="K.state?.zones.filter(e => e.active).length"
        :loading="!K.state"
        v-model:selected="Y"
      >
        <template #filters>
          <div class="field">
            <label for="zc-floor">{{ t('acops.floor') }}</label>
            <select v-model="J" id="zc-floor" class="select">
              <option value>{{ t('acops.allFloors') }}</option>
              <option value="F1">1F</option>
              <option value="F2">2F</option>
            </select>
          </div>
        </template>
        <template #actions>
          <button
            type="button"
            class="btn btn-primary"
            :disabled="!Q || !Y.length || Z"
            @click="$({ power: true }, 'Zone start')"
          >
            <IconPower class="ic ic-sm" aria-hidden="true" />Zone start</button>
          <button type="button" class="btn" :disabled="!Q || !Y.length || Z" @click="ge">
            <IconPowerOff class="ic ic-sm" aria-hidden="true" />Zone stop</button>
          <button type="button" class="btn" :disabled="!Q || !Y.length || Z" @click="X = { mode: 'cool', fan: 'high' }">
            <IconSettings class="ic ic-sm" aria-hidden="true" />Mode / Fan</button>
        </template>
        <template #cell-run="{ row }">
          <b class="mono">{{ row.run }}</b>
          <span class="mono muted">/ {{ row.z.acs.length }}</span>
        </template>
        <template #cell-alarms="{ row: e }">
          <span v-if="e.alarms" class="st st-alarm">{{ e.alarms }}</span>
          <span v-else class="mono">0</span>
        </template>
        <template #cell-role="{ row: e }">
          <span v-if="e.role" class="st" :class="e.role.run ? 'st-run' : 'st-off'">{{ e.role.run ? 'Run' : 'Standby' }}</span>
          <span v-else>—</span>
        </template>
      </AcOpsTable>
    </section>
  </div>
</template>
