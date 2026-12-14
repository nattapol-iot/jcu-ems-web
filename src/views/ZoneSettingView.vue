<script setup>
import { computed, onMounted, ref } from 'vue'
import { acOpsApi } from '../api/acOps.js'
import { errorMessage } from '../api/error.js'
import BaseAlert from '../components/base/BaseAlert.vue'
import AcOpsTable from '../components/common/AcOpsTable.vue'
import { IconCheck, IconLock, IconPencil, IconPlus, IconPowerOff } from '../components/icons.js'
import { useAcOpsEditor } from '../composables/useAcOpsEditor.js'
import { useI18n } from '../composables/useI18n.js'
import { a as k, n as O, t as A } from '../lib/acops.js'
import { w as b } from '../lib/bms.js'
import { useAcopsStore } from '../stores/acops.js'
import { usePermission } from '../stores/bms.js'
const { t } = useI18n()
const { can } = usePermission()
const X = useAcopsStore()
onMounted(() => void X.load())
const Z = useAcOpsEditor()
const Q = ref([])
const $ = computed(() => X.state?.zones.find((e) => e.id === Q.value[0]) ?? null)
const ue = (e) =>
  [...new Set(e.acs.map((e) => b[e]?.floorId).filter(Boolean))]
    .map((e) => (e === 'F1' ? '1F' : '2F'))
    .join(', ') || '—'
const de = computed(() => [
  {
    key: '#',
    label: '#',
    num: true,
    plain: true,
  },
  {
    key: 'id',
    label: t('acops.col.zone'),
    cls: 'tagcell',
  },
  {
    key: 'name',
    label: t('acops.col.zoneName'),
  },
  {
    key: 'acs',
    label: t('acops.col.acGroups'),
    text: (e) => e.acs.join(', '),
    cls: 'mono small',
  },
  {
    key: 'floor',
    label: t('acops.floor'),
    text: ue,
  },
  {
    key: 'mode',
    label: 'Default mode',
    text: (e) => A[e.mode],
  },
  {
    key: 'faultRule',
    label: 'Fault rule',
    text: (e) => O[e.faultRule],
  },
  {
    key: 'staggerSec',
    label: 'Stagger (s)',
    num: true,
  },
  {
    key: 'active',
    label: t('acops.col.status'),
    text: (e) => (e.active ? 'Active' : 'Inactive'),
  },
])
const fe = () =>
  Z.open(
    {
      id: '',
      name: '',
      acs: '',
      mode: 'cool',
      faultRule: 'any',
      staggerSec: 2,
    },
    null,
  )
const pe = () => {
  const e = $.value
  if (e)
    Z.open(
      {
        id: e.id,
        name: e.name,
        acs: e.acs.join(', '),
        mode: e.mode,
        faultRule: e.faultRule,
        staggerSec: e.staggerSec,
      },
      e.id,
    )
}
const me = () =>
  Z.save((e, t_) =>
    acOpsApi.saveZone(
      {
        ...e,
        acs: k(e.acs),
        staggerSec: +e.staggerSec,
        active: true,
      },
      t_,
    ),
  )
const he = () => $.value && Z.run(() => acOpsApi.toggleZone($.value.id))
</script>

<template>
  <div class="pg-fit">
    <BaseAlert
      v-if="X.error"
      :message="errorMessage(X.error)"
      :keeps-input="false"
      class="mb-3"
      @retry="X.load()"
    />
    <section v-if="Z.form.value" class="card ao-ed">
      <div class="card-h">
        <h2>
          <IconPlus class="ic ic-sm" aria-hidden="true" />{{ Z.origKey.value ? t('acops.editTitle', { id: Z.origKey.value }) : t('acops.addTitle') }}</h2>
      </div>
      <div class="ao-form">
        <div class="field">
          <label for="zs-name">{{ t('acops.col.zoneName') }}</label>
          <input
            v-model="Z.form.value.name"
            id="zs-name"
            class="input"
            :class="{ &quot;is-invalid&quot;: Z.bad('name') }"
            maxlength="60"
          >
        </div>
        <div class="field wide">
          <label for="zs-acs">{{ t('acops.col.acGroupsOrder') }}</label>
          <input
            v-model="Z.form.value.acs"
            id="zs-acs"
            class="input mono"
            :class="{ &quot;is-invalid&quot;: Z.bad('acs') }"
            placeholder="AC-201, AC-202"
          >
        </div>
        <div class="field">
          <label for="zs-mode">Default mode</label>
          <select v-model="Z.form.value.mode" id="zs-mode" class="select">
            <option v-for="(e, n) in A" :key="n" :value="n">{{ e }}</option>
          </select>
        </div>
        <div class="field">
          <label for="zs-rule">Fault rule</label>
          <select v-model="Z.form.value.faultRule" id="zs-rule" class="select">
            <option v-for="(e, n) in O" :key="n" :value="n">{{ e }}</option>
          </select>
        </div>
        <div class="field">
          <label for="zs-stg">Stagger (s)</label>
          <input
            v-model.number="Z.form.value.staggerSec"
            id="zs-stg"
            type="number"
            min="0"
            max="60"
            class="input"
            :class="{ &quot;is-invalid&quot;: Z.bad('staggerSec') }"
          >
        </div>
      </div>
      <div v-if="Z.err.value" class="note warn">
        <div>{{ Z.err.value }}</div>
      </div>
      <div class="ao-foot">
        <button type="button" class="btn" @click="Z.close()">{{ t('common.cancel') }}</button>
        <button type="button" class="btn btn-primary" :disabled="Z.saving.value" @click="me">
          <IconCheck class="ic ic-sm" aria-hidden="true" />{{ t('common.save') }}</button>
      </div>
    </section>
    <section class="card fill fill-auto">
      <template v-if="can('ac-zone-setting', 'edit')"></template>
      <div v-else class="note lock ao-lock">
        <IconLock class="ic" aria-hidden="true" />
        <div>{{ t('acops.lock.master') }}</div>
      </div>
      <AcOpsTable
        :title="t('menu.ac-zone-setting')"
        :columns="de"
        :rows="X.state?.zones ?? []"
        :row-key="e => e.id"
        select="single"
        :loading="!X.state"
        v-model:selected="Q"
      >
        <template #actions>
          <button type="button" class="btn btn-primary" :disabled="!can('ac-zone-setting', 'create')" @click="fe">
            <IconPlus class="ic ic-sm" aria-hidden="true" />{{ t('acops.add') }}</button>
          <button type="button" class="btn" :disabled="!can('ac-zone-setting', 'edit') || !$" @click="pe">
            <IconPencil class="ic ic-sm" aria-hidden="true" />{{ t('common.edit') }}</button>
          <button type="button" class="btn" :disabled="!can('ac-zone-setting', 'edit') || !$" @click="he">
            <IconPowerOff class="ic ic-sm" aria-hidden="true" />{{ $?.active === false ? t('acops.activate') : t('acops.deactivate') }}</button>
        </template>
        <template #cell-active="{ row }">
          <span class="st" :class="row.active ? 'st-ok' : 'st-off'">{{ row.active ? 'Active' : 'Inactive' }}</span>
        </template>
      </AcOpsTable>
    </section>
  </div>
</template>
