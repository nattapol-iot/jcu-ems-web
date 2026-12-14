<script>
var v = {
    class: 'card st-tabs',
  },
  y = {
    class: 'tabs',
    role: 'tablist',
  },
  b = ['aria-selected', 'onClick'],
  w = {
    class: 'small muted',
  },
  k = {
    class: 'small muted',
  },
  Re = 'monitoring-setting'
</script>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { acOpsApi } from '../api/acOps.js'
import { errorMessage } from '../api/error.js'
import BaseAlert from '../components/base/BaseAlert.vue'
import BmsSkeleton from '../components/bms/BmsSkeleton.vue'
import AcOpsTable from '../components/common/AcOpsTable.vue'
import { IconCheck, IconLock } from '../components/icons.js'
import { useI18n } from '../composables/useI18n.js'
import { useToast } from '../composables/useToast.js'
import { _ as h, ne as oe, te as se } from '../lib/bms.js'
import { useAcopsStore } from '../stores/acops.js'
import { bmsApi, useBms, usePermission } from '../stores/bms.js'
const { t } = useI18n()
const z = ref('thr')
const ze = computed(() => [
  {
    k: 'thr',
    label: t('monitoringSettings.thresholds'),
  },
  {
    k: 'profile',
    label: t('monitoringSettings.profiles'),
  },
  {
    k: 'mail',
    label: t('acops.mail.title'),
  },
  {
    k: 'map',
    label: t('monitoringSettings.pointMap'),
  },
])
const { can } = usePermission()
const B = useToast()
const { snapshot, error, retryable, store, areaName, tk } = useBms()
const K = computed(() => can(Re, 'edit'))
const He = h.filter((e) => e.type === 'temp')
const q = ['alarmLo', 'warnLo', 'warnHi', 'alarmHi', 'rhWarnHi', 'rhAlarmHi']
const J = ref(null)
async function Ue(e, t_, n) {
  const r = n.target
  const i = Number.parseFloat(r.value)
  const a = snapshot.value?.thresholds[e]?.[t_]
  if (!Number.isFinite(i)) (B.error(t('monitoringSettings.invalid')), a != null && (r.value = String(a)))
  else if (i !== a) {
    J.value = `${e}:${t_}`
    try {
      await bmsApi.setThreshold(e, t_, i)
      B.success(
        t('monitoringSettings.saved', {
          id: e,
        }),
      )
      await store.refresh()
    } catch (e) {
      B.error(errorMessage(e))
      if (a != null) r.value = String(a)
    } finally {
      J.value = null
    }
  }
}
const Y = useAcopsStore()
onMounted(() => void Y.load())
const We = ['critical', 'high', 'medium', 'low']
const X = computed(() => Y.state?.mail ?? null)
const Z = computed(() => X.value?.smtp ?? '')
const Ge = computed(() => X.value?.from ?? '')
async function Q(e) {
  try {
    await acOpsApi.saveMail(e)
    await Y.load()
    B.success(t('common.saved'))
  } catch (e) {
    B.error(errorMessage(e))
    await Y.load()
  }
}
function $(e, t_2) {
  if (X.value && t_2.trim() !== X.value[e])
    Q({
      ...X.value,
      [e]: t_2.trim(),
    })
}
function Ke(e, t_3, n) {
  if (!X.value) return
  const r = X.value.levels[e].filter((e) => e !== t_3)
  Q({
    ...X.value,
    levels: {
      ...X.value.levels,
      [e]: n ? [...r, t_3] : r,
    },
  })
}
function qe() {
  if (Z.value) {
    B.info(
      t('acops.mail.testSent', {
        smtp: Z.value,
      }),
    )
  } else B.error(t('acops.mail.noSmtp'))
}
const Je = Object.entries(se)
const Ye = (e) =>
  h
    .filter((t_4) => t_4.profile === e)
    .map((e) => e.id)
    .join(', ')
const Xe = Object.entries(oe).flatMap(([e, t_5]) =>
  t_5.map((t_6) => ({
    type: e,
    ...t_6,
  })),
)
const Ze = computed(() => [
  {
    key: 'id',
    label: 'Tag',
    cls: 'tagcell',
  },
  {
    key: 'name',
    label: t('equipment.col.name'),
    text: (e) => `${e.name} ${areaName(e.areaId)}`,
  },
  ...q.map((e) => ({
    key: e,
    label: tk(`monitoringSettings.key.${e}`),
    num: true,
    text: (t_7) => snapshot.value?.thresholds[t_7.id]?.[e] ?? '',
  })),
])
const Qe = [
  {
    key: 'type',
    label: 'Device type',
  },
  {
    key: 'point',
    label: 'Logical point',
    cls: 'mono',
  },
  {
    key: 'label',
    label: t('monitoringSettings.pm.desc'),
  },
  {
    key: 'unit',
    label: t('monitoringSettings.pm.unit'),
  },
  {
    key: 'rw',
    label: 'R/W',
  },
  {
    key: 'address',
    label: 'Address / Object',
    cls: 'muted',
  },
  {
    key: 'scale',
    label: 'Scale',
    cls: 'muted',
  },
]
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
    <template v-if="K"></template>
    <div v-else class="note lock mb-3">
      <IconLock class="ic" aria-hidden="true" />
      <div>
        <b>Permission denied:</b> {{ t('monitoringSettings.readOnly') }}</div>
    </div>
    <div class="card st-tabs">
      <div class="tabs" role="tablist">
        <button v-for="e in ze" :key="e.k" type="button" role="tab" :aria-selected="z === e.k" @click="z = e.k">{{ e.label }}</button>
      </div>
    </div>
    <div class="fill-row st-body flex flex-col gap-3">
      <section v-if="z === 'thr'" class="card fill fill-auto">
        <div class="card-h">
          <h2>{{ t('monitoringSettings.thresholds') }}</h2>
          <span class="small muted">{{ t('monitoringSettings.thresholdsHint') }}</span>
        </div>
        <AcOpsTable
          :title="t('monitoringSettings.thresholds')"
          :columns="Ze"
          :rows="He"
          :row-key="e => e.id"
          :loading="!snapshot"
        >
          <template #cell-name="{ row }">
            {{ row.name }}<div class="small muted">{{ areaName(row.areaId) }}</div>
          </template>
          <template v-for="t_10 in q" #[`cell-${t_10}`]="{ row: n }">
            <input
              type="number"
              class="input w-[76px] text-right max-sm:text-base"
              :step="t_10.startsWith('rh') ? 1 : 0.5"
              :value="snapshot?.thresholds[n.id]?.[t_10] ?? ''"
              :disabled="!K || J === `${n.id}:${t_10}`"
              :aria-label="`${n.id} ${tk(`monitoringSettings.key.${t_10}`)}`"
              @click.stop=""
              @change="Ue(n.id, t_10, $event)"
            >
          </template>
        </AcOpsTable>
      </section>
      <section v-if="z === 'profile'" class="card fill">
        <div class="card-h">
          <h2>{{ t('monitoringSettings.profiles') }}</h2>
          <span class="small muted">{{ t('monitoringSettings.profilesHint') }}</span>
        </div>
        <div class="card-b scroll-y grid content-start gap-3 lg:grid-cols-2" style="flex: 1 1 0">
          <div v-for="[n, i] in Je" :key="n" class="fp-sec">
            <h3>
              {{ n }} <span v-if="i.mock" class="tag mock">{{ t('bms.simulated') }}</span>
            </h3>
            <div class="b">
              <dl class="kv">
                <dt>{{ t('monitoringSettings.profile.name') }}</dt>
                <dd>{{ i.label }}</dd>
                <dt>On/Off</dt>
                <dd>{{ i.power.write ? t('monitoringSettings.writable') : t('monitoringSettings.readOnlyPoint') }}</dd>
                <dt>Setpoint</dt>
                <dd>
                  {{ i.setpoint.write ? t('monitoringSettings.range', { min: i.setpoint.min, max: i.setpoint.max, step: i.setpoint.step }) : t('monitoringSettings.readOnlyPoint') }}</dd>
                <dt>Mode</dt>
                <dd>{{ i.mode.write ? t('monitoringSettings.writable') : t('monitoringSettings.readOnlyPoint') }}: {{ i.mode.options.map(e => e.v).join(', ') }}</dd>
                <dt>Fan</dt>
                <dd>{{ i.fan.write ? t('monitoringSettings.writable') : t('monitoringSettings.readOnlyPoint') }}: {{ i.fan.options.map(e => e.v).join(', ') }}</dd>
                <dt>Override</dt>
                <dd>{{ i.override.write ? i.override.durations.map(t_11 => t('common.minutes', { n: t_11 })).join(', ') : t('monitoringSettings.notSupported') }}</dd>
                <dt>Readback timeout</dt>
                <dd>{{ t('monitoringSettings.seconds', { n: i.readbackTimeoutSec }) }}</dd>
                <dt>Error codes</dt>
                <dd>
                  <div v-for="(e, n) in i.errorCodes" :key="n">
                    <span class="mono">{{ n }}</span> {{ e }}</div>
                </dd>
                <dt>{{ t('monitoringSettings.profile.usedBy') }}</dt>
                <dd class="mono">{{ Ye(n) }}</dd>
              </dl>
            </div>
          </div>
        </div>
      </section>
      <template v-if="z === 'mail'">
        <section v-if="X" class="card fill fill-auto">
          <div class="card-h">
            <h2>{{ t('acops.mail.title') }}</h2>
            <span class="small muted">{{ t('acops.mail.sub') }}</span>
          </div>
          <div class="ao-form">
            <div class="field">
              <label for="ml-smtp">{{ t('acops.mail.smtp') }}</label>
              <input
                id="ml-smtp"
                class="input"
                :value="Z"
                placeholder="smtp.jcu.local:25 (Q10)"
                :disabled="!K"
                @change="$('smtp', $event.target.value)"
              >
            </div>
            <div class="field">
              <label for="ml-from">{{ t('acops.mail.from') }}</label>
              <input
                id="ml-from"
                class="input"
                type="email"
                :value="Ge"
                :disabled="!K"
                @change="$('from', $event.target.value)"
              >
            </div>
            <div class="field">
              <span class="lbl">
              </span>
              <button type="button" class="btn" :disabled="!K" @click="qe">
                <IconCheck class="ic ic-sm" aria-hidden="true" />{{ t('acops.mail.test') }}</button>
            </div>
          </div>
          <div class="tbl-wrap" style="max-height: none">
            <table class="tbl">
              <thead>
                <tr>
                  <th>
                    <span class="th">{{ t('acops.mail.level') }}</span>
                  </th>
                  <th>
                    <span class="th">{{ t('acops.mail.to') }}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="n in We" :key="n">
                  <td>
                    <b>{{ t(`acops.mail.lv.${n}`) }}</b>
                  </td>
                  <td>
                    <label v-for="e in Y.state?.recipients ?? []" :key="e.id" class="ao-chk" :title="e.role">
                      <input
                        type="checkbox"
                        :checked="X.levels[n].includes(e.id)"
                        :disabled="!K"
                        @change="Ke(n, e.id, $event.target.checked)"
                      >{{ e.name }}</label>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
        <section v-else class="card">
          <BmsSkeleton layout="table" :rows="4" :cols="2" />
        </section>
      </template>
      <section v-if="z === 'map'" class="card fill fill-auto">
        <div class="card-h">
          <h2>{{ t('monitoringSettings.pointMap') }}</h2>
          <span class="tag mock">{{ t('monitoringSettings.pointMapPending') }}</span>
        </div>
        <AcOpsTable
          :title="t('monitoringSettings.pointMap')"
          :columns="Qe"
          :rows="Xe"
          :row-key="e => `${e.type}:${e.point}`"
        />
      </section>
    </div>
  </div>
</template>
