<script setup>
import { computed, onMounted, ref } from 'vue'
import { acOpsApi } from '../api/acOps.js'
import { errorMessage } from '../api/error.js'
import BaseAlert from '../components/base/BaseAlert.vue'
import AcOpsTable from '../components/common/AcOpsTable.vue'
import { IconCheck, IconLock, IconPencil, IconPlus, IconPowerOff, IconRotate } from '../components/icons.js'
import { useAcOpsEditor } from '../composables/useAcOpsEditor.js'
import { useConfirm } from '../composables/useConfirm.js'
import { useI18n } from '../composables/useI18n.js'
import { a as A, i as k } from '../lib/acops.js'
import { q as v } from '../lib/bms.js'
import { useAcopsStore } from '../stores/acops.js'
import { useBms, usePermission } from '../stores/bms.js'
const { t } = useI18n()
const { can } = usePermission()
const { confirm } = useConfirm()
const Y = useAcopsStore()
useBms()
onMounted(() => void Y.load())
const X = useAcOpsEditor()
const Z = ref([])
const Q = computed(() => Y.state?.rotations.find((e) => e.id === Z.value[0]) ?? null)
const $ = (e) => e.zones.filter((t_, n) => (n - e.pos + e.zones.length) % e.zones.length < e.run)
const ye = computed(() => [
  {
    key: '#',
    label: '#',
    num: true,
    plain: true,
  },
  {
    key: 'id',
    label: t('acops.col.rotation'),
    cls: 'tagcell',
  },
  {
    key: 'room',
    label: t('acops.col.room'),
  },
  {
    key: 'zones',
    label: t('acops.col.zonesOrder'),
    text: (e) => e.zones.join(', '),
    cls: 'mono small',
  },
  {
    key: 'run',
    label: 'Run count',
    num: true,
  },
  {
    key: 'now',
    label: t('acops.col.runNow'),
    text: (e) => $(e).join(', '),
    cls: 'mono',
  },
  {
    key: 'period',
    label: t('acops.col.period'),
    text: (e) => k[e.period],
  },
  {
    key: 'changeOver',
    label: 'Change-over',
  },
  {
    key: 'overlapMin',
    label: 'Overlap (min)',
    num: true,
  },
  {
    key: 'assistDt',
    label: 'Assist ΔT (°C)',
    num: true,
    text: (e) => v(e.assistDt, 1),
  },
  {
    key: 'delayMin',
    label: 'Delay (min)',
    num: true,
  },
  {
    key: 'active',
    label: t('acops.col.status'),
    text: (e) => (e.active ? 'Active' : 'Inactive'),
  },
])
const be = () =>
  X.open(
    {
      room: '',
      zones: '',
      run: 1,
      period: 'weekly',
      changeOver: 'Mon 08:00',
      overlapMin: 5,
      assistDt: 2,
      delayMin: 10,
    },
    null,
  )
const xe = () => {
  const e = Q.value
  if (e)
    X.open(
      {
        room: e.room,
        zones: e.zones.join(', '),
        run: e.run,
        period: e.period,
        changeOver: e.changeOver,
        overlapMin: e.overlapMin,
        assistDt: e.assistDt,
        delayMin: e.delayMin,
      },
      e.id,
    )
}
const Se = () =>
  X.save((e, t_2) =>
    acOpsApi.saveRotation(
      {
        ...e,
        id: t_2 ?? '',
        zones: A(e.zones),
      },
      t_2,
    ),
  )
const Ce = () => Q.value && X.run(() => acOpsApi.toggleRotation(Q.value.id))
async function we() {
  const e = Q.value
  if (!e) return
  const t_3 = e.zones.filter(
    (t_4, n) => (n - ((e.pos + 1) % e.zones.length) + e.zones.length) % e.zones.length < e.run,
  )
  if (
    await confirm(
      t('acops.rot.coConfirm', {
        id: e.id,
        from: $(e).join(', '),
        to: t_3.join(', '),
      }),
    )
  )
    await X.run(
      () => acOpsApi.changeOver(e.id),
      t('acops.rot.coDone', {
        id: e.id,
        from: $(e).join(', '),
        to: t_3.join(', '),
      }),
    )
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
          <IconPlus class="ic ic-sm" aria-hidden="true" />{{ X.origKey.value ? t('acops.editTitle', { id: X.origKey.value }) : t('acops.addTitle') }}</h2>
      </div>
      <div class="ao-form">
        <div class="field">
          <label for="ro-room">{{ t('acops.col.room') }}</label>
          <input
            v-model="X.form.value.room"
            id="ro-room"
            class="input"
            :class="{ &quot;is-invalid&quot;: X.bad('room') }"
            maxlength="60"
          >
        </div>
        <div class="field">
          <label for="ro-zones">{{ t('acops.col.zonesOrder') }}</label>
          <input
            v-model="X.form.value.zones"
            id="ro-zones"
            class="input mono"
            :class="{ &quot;is-invalid&quot;: X.bad('zones') }"
            placeholder="Z-04, Z-05"
          >
        </div>
        <div class="field">
          <label for="ro-run">Run count</label>
          <input
            v-model.number="X.form.value.run"
            id="ro-run"
            type="number"
            min="1"
            class="input"
            :class="{ &quot;is-invalid&quot;: X.bad('run') }"
          >
        </div>
        <div class="field">
          <label for="ro-per">{{ t('acops.col.period') }}</label>
          <select
            v-model="X.form.value.period"
            id="ro-per"
            class="select"
            @change="X.form.value.changeOver = X.form.value.period === 'weekly' ? 'Mon 08:00' : '08:00'"
          >
            <option v-for="(e, n) in k" :key="n" :value="n">{{ e }}</option>
          </select>
        </div>
        <div class="field">
          <label for="ro-co">Change-over</label>
          <input
            v-model="X.form.value.changeOver"
            id="ro-co"
            class="input mono"
            :class="{ &quot;is-invalid&quot;: X.bad('changeOver') }"
            :placeholder="X.form.value.period === 'weekly' ? 'Mon 08:00' : '08:00'"
          >
        </div>
        <div class="field">
          <label for="ro-ov">Overlap (min)</label>
          <input
            v-model.number="X.form.value.overlapMin"
            id="ro-ov"
            type="number"
            min="0"
            max="60"
            class="input"
            :class="{ &quot;is-invalid&quot;: X.bad('overlapMin') }"
          >
        </div>
        <div class="field">
          <label for="ro-dt">Assist ΔT (°C)</label>
          <input
            v-model.number="X.form.value.assistDt"
            id="ro-dt"
            type="number"
            min="0.5"
            step="0.5"
            class="input"
            :class="{ &quot;is-invalid&quot;: X.bad('assistDt') }"
          >
        </div>
        <div class="field">
          <label for="ro-dl">Delay (min)</label>
          <input
            v-model.number="X.form.value.delayMin"
            id="ro-dl"
            type="number"
            min="1"
            class="input"
            :class="{ &quot;is-invalid&quot;: X.bad('delayMin') }"
          >
        </div>
      </div>
      <div v-if="X.err.value" class="note warn">
        <div>{{ X.err.value }}</div>
      </div>
      <div class="ao-foot">
        <button type="button" class="btn" @click="X.close()">{{ t('common.cancel') }}</button>
        <button type="button" class="btn btn-primary" :disabled="X.saving.value" @click="Se">
          <IconCheck class="ic ic-sm" aria-hidden="true" />{{ t('common.save') }}</button>
      </div>
    </section>
    <section class="card fill fill-auto">
      <template v-if="can('ac-rotation', 'edit')"></template>
      <div v-else class="note lock ao-lock">
        <IconLock class="ic" aria-hidden="true" />
        <div>{{ t('acops.lock.master') }}</div>
      </div>
      <AcOpsTable
        :title="t('menu.ac-rotation')"
        :columns="ye"
        :rows="Y.state?.rotations ?? []"
        :row-key="e => e.id"
        select="single"
        :loading="!Y.state"
        v-model:selected="Z"
      >
        <template #actions>
          <button type="button" class="btn btn-primary" :disabled="!can('ac-rotation', 'create')" @click="be">
            <IconPlus class="ic ic-sm" aria-hidden="true" />{{ t('acops.add') }}</button>
          <button type="button" class="btn" :disabled="!can('ac-rotation', 'edit') || !Q" @click="xe">
            <IconPencil class="ic ic-sm" aria-hidden="true" />{{ t('common.edit') }}</button>
          <button type="button" class="btn" :disabled="!can('ac-rotation', 'edit') || !Q?.active" @click="we">
            <IconRotate class="ic ic-sm" aria-hidden="true" />Change over now</button>
          <button type="button" class="btn" :disabled="!can('ac-rotation', 'edit') || !Q" @click="Ce">
            <IconPowerOff class="ic ic-sm" aria-hidden="true" />{{ Q?.active === false ? t('acops.activate') : t('acops.deactivate') }}</button>
        </template>
        <template #cell-active="{ row }">
          <span class="st" :class="row.active ? 'st-ok' : 'st-off'">{{ row.active ? 'Active' : 'Inactive' }}</span>
        </template>
      </AcOpsTable>
    </section>
  </div>
</template>
