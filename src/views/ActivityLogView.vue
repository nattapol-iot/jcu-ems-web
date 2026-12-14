<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { errorMessage, isRetryable } from '../api/error.js'
import BaseAlert from '../components/base/BaseAlert.vue'
import BmsChip from '../components/bms/BmsChip.vue'
import AcOpsTable from '../components/common/AcOpsTable.vue'
import { useI18n } from '../composables/useI18n.js'
import { K as v, fe as b, w as y } from '../lib/bms.js'
import { Eu as C } from '../lib/bmsStatus.js'
import { bmsApi, useBmsStore, useBmsText, useBmsUiStore } from '../stores/bms.js'
const { t } = useI18n()
const { bt } = useBmsText()
const L = ref([])
const R = ref(true)
const z = ref(null)
const B = ref(false)
async function V() {
  R.value = true
  try {
    L.value = await bmsApi.activity()
    z.value = null
  } catch (e) {
    z.value = errorMessage(e)
    B.value = isRetryable(e)
  } finally {
    R.value = false
  }
}
onMounted(V)
const H = useBmsStore()
watch(
  () => H.snapshot?.at,
  async () => {
    try {
      L.value = await bmsApi.activity()
    } catch {}
  },
)
const U = useBmsUiStore()
const W = (e) => y[e.deviceId] && U.openFp(e.deviceId)
const G = {
  ok: 'ok',
  pending: 'info',
  failed: 'alarm',
}
const K = computed(() => [
  {
    key: 'ts',
    label: t('activityLog.col.time'),
    text: (e) => b(v(e.ts)),
    sort: (e) => v(e.ts) ?? 0,
    num: false,
  },
  {
    key: 'user',
    label: t('activityLog.col.user'),
    text: (e) => `${e.user} (${e.role})`,
  },
  {
    key: 'action',
    label: t('activityLog.col.action'),
    text: (e) => bt(e.action),
  },
  {
    key: 'deviceId',
    label: t('activityLog.col.device'),
    cls: 'tagcell',
  },
  {
    key: 'before',
    label: t('activityLog.col.before'),
    text: (e) => e.before || '—',
  },
  {
    key: 'after',
    label: t('activityLog.col.after'),
    text: (e) => e.after || '—',
  },
  {
    key: 'result',
    label: t('activityLog.col.result'),
    text: (e) => bt(e.resultText),
  },
])
</script>

<template>
  <div class="pg-fit">
    <BaseAlert v-if="z" :message="z" :retryable="B" :keeps-input="false" class="mb-3" @retry="V()" />
    <section class="card fill fill-auto">
      <AcOpsTable
        :title="t('menu.activity-log')"
        :columns="K"
        :rows="L"
        :row-key="e => e.id"
        :loading="R"
        :empty-text="t('activityLog.empty')"
        :default-sort="{ key: 'ts', order: 'desc' }"
        clickable
        @row="W"
      >
        <template #cell-ts="{ row }">
          <span class="mono small whitespace-nowrap">{{ b(v(row.ts)) }}</span>
        </template>
        <template #cell-user="{ row: e }">
          {{ e.user }}<div class="small muted">{{ e.role }}</div>
        </template>
        <template #cell-before="{ row: e }">
          <span class="small">{{ e.before || '—' }}</span>
        </template>
        <template #cell-after="{ row: e }">
          <b class="small">{{ e.after || '—' }}</b>
        </template>
        <template #cell-result="{ row: t_ }">
          <BmsChip :tone="G[t_.result]" :icon="C[t_.result]" :label="bt(t_.resultText)" />
        </template>
        <template #foot>{{ t('activityLog.footer') }} · {{ t('bms.timezone') }}</template>
      </AcOpsTable>
    </section>
  </div>
</template>
