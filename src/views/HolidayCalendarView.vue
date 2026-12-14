<script setup>
import { computed, onMounted, ref } from 'vue'
import { acOpsApi } from '../api/acOps.js'
import { errorMessage } from '../api/error.js'
import BaseAlert from '../components/base/BaseAlert.vue'
import AcOpsTable from '../components/common/AcOpsTable.vue'
import { IconCheck, IconLock, IconPencil, IconPlus, IconTrash, IconUpload } from '../components/icons.js'
import { useAcOpsEditor } from '../composables/useAcOpsEditor.js'
import { useConfirm } from '../composables/useConfirm.js'
import { useI18n } from '../composables/useI18n.js'
import { useToast } from '../composables/useToast.js'
import { r as A } from '../lib/acops.js'
import { K as ie, fe as ae } from '../lib/bms.js'
import { useAcopsStore } from '../stores/acops.js'
import { usePermission } from '../stores/bms.js'
const { t } = useI18n()
const { can } = usePermission()
const J = useToast()
const { confirm } = useConfirm()
const Y = useAcopsStore()
onMounted(() => void Y.load())
const X = useAcOpsEditor()
const Z = ref([])
const Q = computed(() => Y.state?.holidays.find((e) => e.date === Z.value[0]) ?? null)
const $ = (e) => e.split('-').reverse().join('/')
const me = new Date().toISOString().slice(0, 10)
const he = computed(() => [
  {
    key: '#',
    label: '#',
    num: true,
    plain: true,
  },
  {
    key: 'date',
    label: t('acops.col.date'),
    text: (e) => $(e.date),
    cls: 'mono',
  },
  {
    key: 'name',
    label: t('acops.col.holidayName'),
  },
  {
    key: 'action',
    label: t('acops.col.action'),
    text: (e) => A[e.action],
  },
  {
    key: 'updatedAt',
    label: t('acops.col.updated'),
    text: (e) => ae(ie(e.updatedAt)),
    cls: 'mono small',
  },
])
const ge = () =>
  X.open(
    {
      date: '',
      name: '',
      action: 'all-off',
    },
    null,
  )
const _e = () =>
  Q.value &&
  X.open(
    {
      date: Q.value.date,
      name: Q.value.name,
      action: Q.value.action,
    },
    Q.value.date,
  )
const ve = () => X.save((e, t_) => acOpsApi.saveHoliday(e, t_))
async function ye() {
  const e = Q.value
  if (
    e &&
    (await confirm(
      t('acops.hol.delConfirm', {
        date: $(e.date),
        name: e.name,
      }),
    ))
  ) {
    await X.run(() => acOpsApi.deleteHoliday(e.date), t('common.deleted'))
    Z.value = []
  }
}
async function be(e) {
  const t_2 = e.target
  const n = t_2.files?.[0]
  if (((t_2.value = ''), !n)) return
  const r = []
  let i = 0
  for (let e of (await n.text()).split(/\r?\n/)) {
    if (!e.trim()) continue
    const [t_3, n, a] = e.split(',').map((e) => e.trim().replace(/^"|"$/g, ''))
    const o = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(t_3 ?? '')
    const s = o ? `${o[3]}-${o[2]}-${o[1]}` : /^\d{4}-\d{2}-\d{2}$/.test(t_3 ?? '') ? t_3 : ''
    if (!s || !n) {
      i++
    } else
      r.push({
        date: s,
        name: n,
        action: /sunday/i.test(a ?? '') ? 'sunday' : 'all-off',
      })
  }
  try {
    const e = await acOpsApi.importHolidays(r)
    J.success(
      t('acops.hol.imported', {
        n: e.n,
        skipped: i + r.length - e.n,
      }),
    )
    await Y.load()
  } catch (e) {
    J.error(errorMessage(e))
  }
}
</script>

<template>
  <div class="pg-fit">
    <BaseAlert
      v-if="Y.error"
      :message="errorMessage(Y.error)"
      :keeps-input="false"
      class="mb-3"
      @retry="Y.load()"
    />
    <section v-if="X.form.value" class="card ao-ed">
      <div class="card-h">
        <h2>
          <IconPlus class="ic ic-sm" aria-hidden="true" />{{ X.origKey.value ? t('acops.editTitle', { id: $(X.origKey.value) }) : t('acops.addTitle') }}</h2>
      </div>
      <div class="ao-form">
        <div class="field">
          <label for="ho-date">{{ t('acops.col.date') }}</label>
          <input
            v-model="X.form.value.date"
            id="ho-date"
            type="date"
            class="input"
            :class="{ &quot;is-invalid&quot;: X.bad('date') }"
          >
        </div>
        <div class="field wide">
          <label for="ho-name">{{ t('acops.col.holidayName') }}</label>
          <input
            v-model="X.form.value.name"
            id="ho-name"
            class="input"
            :class="{ &quot;is-invalid&quot;: X.bad('name') }"
            maxlength="60"
          >
        </div>
        <div class="field">
          <label for="ho-act">{{ t('acops.col.action') }}</label>
          <select v-model="X.form.value.action" id="ho-act" class="select">
            <option v-for="(e, n) in A" :key="n" :value="n">{{ e }}</option>
          </select>
        </div>
      </div>
      <div v-if="X.err.value" class="note warn">
        <div>{{ X.err.value }}</div>
      </div>
      <div class="ao-foot">
        <button type="button" class="btn" @click="X.close()">{{ t('common.cancel') }}</button>
        <button type="button" class="btn btn-primary" :disabled="X.saving.value" @click="ve">
          <IconCheck class="ic ic-sm" aria-hidden="true" />{{ t('common.save') }}</button>
      </div>
    </section>
    <section class="card fill fill-auto">
      <template v-if="can('ac-holiday', 'edit')"></template>
      <div v-else class="note lock ao-lock">
        <IconLock class="ic" aria-hidden="true" />
        <div>{{ t('acops.lock.master') }}</div>
      </div>
      <AcOpsTable
        :title="t('menu.ac-holiday')"
        :columns="he"
        :rows="Y.state?.holidays ?? []"
        :row-key="e => e.date"
        select="single"
        :loading="!Y.state"
        v-model:selected="Z"
      >
        <template #actions>
          <button type="button" class="btn btn-primary" :disabled="!can('ac-holiday', 'create')" @click="ge">
            <IconPlus class="ic ic-sm" aria-hidden="true" />{{ t('acops.add') }}</button>
          <button type="button" class="btn" :disabled="!can('ac-holiday', 'edit') || !Q" @click="_e">
            <IconPencil class="ic ic-sm" aria-hidden="true" />{{ t('common.edit') }}</button>
          <button type="button" class="btn" :disabled="!can('ac-holiday', 'delete') || !Q" @click="ye">
            <IconTrash class="ic ic-sm" aria-hidden="true" />{{ t('common.delete') }}</button>
          <label class="btn" :class="{ &quot;is-dis&quot;: !can('ac-holiday', 'create') }">
            <IconUpload class="ic ic-sm" aria-hidden="true" />{{ t('acops.hol.importCsv') }}<input type="file" accept=".csv,text/csv" hidden :disabled="!can('ac-holiday', 'create')" @change="be">
          </label>
        </template>
        <template #cell-date="{ row }">
          <span class="mono" :class="{ muted: row.date < me }">{{ $(row.date) }}</span>
        </template>
        <template #cell-action="{ row: r }">
          <span class="st" :class="r.action === 'all-off' ? 'st-off' : 'st-run'">{{ A[r.action] }}</span>
        </template>
        <template #foot>{{ t('acops.hol.csvHint') }}</template>
      </AcOpsTable>
    </section>
  </div>
</template>
