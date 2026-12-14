<script>
var F = {
  value: '',
}
</script>

<script setup>
import { computed, ref, watch } from 'vue'
import { acOpsApi } from '../api/acOps.js'
import { errorMessage, isRetryable } from '../api/error.js'
import BaseAlert from '../components/base/BaseAlert.vue'
import BmsChart from '../components/bms/BmsChart.vue'
import BmsSkeleton from '../components/bms/BmsSkeleton.vue'
import AcOpsTable from '../components/common/AcOpsTable.vue'
import { useI18n } from '../composables/useI18n.js'
import { q as x } from '../lib/bms.js'
import { kl as S } from '../lib/energy.js'
const { t } = useI18n()
const K = ref('month')
const q = ref('')
const J = ref(null)
const Y = ref(null)
const X = ref(false)
async function Z() {
  try {
    J.value = await acOpsApi.energyReport(K.value, q.value)
    Y.value = null
  } catch (e) {
    Y.value = errorMessage(e)
    X.value = isRetryable(e)
  }
}
watch([K, q], Z, {
  immediate: true,
})
const Q = (e) => S[e % S.length]
const $ = computed(() => {
  const e = J.value
  if (!e) return null
  const t_ = e.series[0]?.values.findIndex((e) => e == null) ?? -1
  return {
    kind: 'stack',
    key: `ac-er-${e.period}-${q.value}`,
    aria: t('acops.er.aria'),
    unit: 'kWh',
    digits: 1,
    cats: e.cats.map((t_2, n) => ({
      label: t_2,
      title: t_2,
      fut: e.series[0]?.values[n] == null,
    })),
    series: e.series.map((e, t_3) => ({
      name: e.name,
      color: Q(t_3),
      values: e.values.map((e) => e ?? 0),
    })),
    nowIdx: t_ > 0 ? t_ - 1 : null,
    zoom: e.period === 'month',
  }
})
const re = computed(() =>
  J.value ? J.value.series.reduce((e, t_4) => e + t_4.values.reduce((e, t_5) => e + (t_5 ?? 0), 0), 0) : 0,
)
const ie = computed(() => t(`acops.er.title.${K.value}`))
const ae = computed(() => [
  {
    key: 'id',
    label: 'Group',
    cls: 'tagcell',
  },
  {
    key: 'name',
    label: t('acops.col.groupName'),
  },
  {
    key: 'floorId',
    label: t('acops.floor'),
    text: (e) => (e.floorId === 'F1' ? '1F' : '2F'),
  },
  {
    key: 'kwh',
    label: 'kWh',
    num: true,
    text: (e) => e.kwh,
  },
  {
    key: 'runH',
    label: 'Run h',
    num: true,
    text: (e) => e.runH,
  },
  {
    key: 'compH',
    label: 'Compressor h',
    num: true,
    text: (e) => e.compH,
  },
  {
    key: 'alarms',
    label: 'Alarms',
    num: true,
  },
])
</script>

<template>
  <div class="pg-fit">
    <BaseAlert v-if="Y" :message="Y" :retryable="X" :keeps-input="false" class="mb-3" @retry="Z()" />
    <section class="card fill">
      <AcOpsTable
        :title="t('menu.ac-energy')"
        :columns="ae"
        :rows="J?.rows ?? []"
        :row-key="e => e.id"
        :loading="!J"
      >
        <template #filters>
          <div class="field">
            <span class="lbl">{{ t('acops.er.period') }}</span>
            <div class="seg" role="group" :aria-label="t('acops.er.period')">
              <button v-for="n in ['day', 'month', 'year']" :key="n" type="button" :aria-pressed="K === n" @click="K = n">{{ t(`acops.er.p.${n}`) }}</button>
            </div>
          </div>
          <div class="field">
            <label for="er-floor">{{ t('acops.floor') }}</label>
            <select v-model="q" id="er-floor" class="select">
              <option value>{{ t('acops.allFloors') }}</option>
              <option value="F1">1F</option>
              <option value="F2">2F</option>
            </select>
          </div>
        </template>
        <template #above>
          <div class="card-b er-chart">
            <div class="row" style="margin-bottom: 6px">
              <b>{{ ie }}</b>
              <span class="small muted right">{{ t('acops.er.total', { v: x(re, 0) }) }}</span>
            </div>
            <BmsChart v-if="$" :spec="$" :height="170" fill />
            <BmsSkeleton v-else layout="chart" bare :height="220" />
            <div class="chart-legend" style="margin-top: 6px">
              <span v-for="(e, r) in J?.series ?? []" :key="e.id">
                <span class="sw box" :style="{ background: Q(r) }"></span>{{ e.name }}</span>
            </div>
          </div>
          <div class="card-h">
            <h2>{{ t('acops.er.byGroup') }}</h2>
          </div>
        </template>
        <template #cell-kwh="{ row }">
          <span class="mono">{{ x(row.kwh, 1) }}</span>
        </template>
        <template #cell-runH="{ row: n }">
          <span class="mono">{{ x(n.runH, 1) }}</span>
        </template>
        <template #cell-compH="{ row: n }">
          <span class="mono">{{ x(n.compH, 1) }}</span>
        </template>
        <template #cell-alarms="{ row: e }">
          <span v-if="e.alarms" class="st st-alarm">{{ e.alarms }}</span>
          <span v-else class="mono">0</span>
        </template>
      </AcOpsTable>
    </section>
  </div>
</template>
