<script setup>
import { computed, onMounted, ref } from 'vue'
import { acOpsApi } from '../api/acOps.js'
import { errorMessage } from '../api/error.js'
import BaseAlert from '../components/base/BaseAlert.vue'
import AcOpsTable from '../components/common/AcOpsTable.vue'
import { IconCheck, IconLock, IconPencil, IconPlus, IconPowerOff } from '../components/icons.js'
import { useAcOpsEditor } from '../composables/useAcOpsEditor.js'
import { useI18n } from '../composables/useI18n.js'
import { e as A, t as k } from '../lib/acops.js'
import { K as b, fe as ae } from '../lib/bms.js'
import { useAcopsStore } from '../stores/acops.js'
import { usePermission } from '../stores/bms.js'
const { t } = useI18n()
const { can } = usePermission()
const X = useAcopsStore()
onMounted(() => void X.load())
const Z = useAcOpsEditor()
const Q = ref([])
const $ = computed(() => X.state?.schedules.find((e) => e.id === Q.value[0]) ?? null)
const me = computed(() => [
  {
    key: '#',
    label: '#',
    num: true,
    plain: true,
  },
  {
    key: 'name',
    label: t('acops.col.scheduleName'),
  },
  {
    key: 'targets',
    label: t('acops.col.targets'),
    text: (e) => e.targets.join(', '),
    cls: 'mono small',
  },
  {
    key: 'days',
    label: t('acops.col.days'),
    text: (e) => A[e.days],
  },
  {
    key: 'on',
    label: t('acops.col.on'),
    cls: 'mono',
  },
  {
    key: 'off',
    label: t('acops.col.off'),
    cls: 'mono',
  },
  {
    key: 'mode',
    label: 'Mode',
    text: (e) => k[e.mode],
  },
  {
    key: 'active',
    label: t('acops.col.status'),
    text: (e) => (e.active ? 'Active' : 'Inactive'),
  },
  {
    key: 'updatedAt',
    label: t('acops.col.updated'),
    text: (e) => ae(b(e.updatedAt)),
    cls: 'mono small',
  },
])
const he = () =>
  Z.open(
    {
      name: '',
      targets: '',
      days: 'mon-fri',
      on: '08:00',
      off: '17:00',
      mode: 'cool',
    },
    null,
  )
const ge = () =>
  $.value &&
  Z.open(
    {
      id: $.value.id,
      name: $.value.name,
      targets: $.value.targets.join(', '),
      days: $.value.days,
      on: $.value.on,
      off: $.value.off,
      mode: $.value.mode,
    },
    $.value.id,
  )
const _e = () =>
  Z.save((e) =>
    acOpsApi.saveSchedule({
      ...e,
      targets: e.targets.split(/[\s,]+/).filter(Boolean),
    }),
  )
const ve = () => $.value && Z.run(() => acOpsApi.toggleSchedule($.value.id))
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
          <label for="sc-name">{{ t('acops.col.scheduleName') }}</label>
          <input
            v-model="Z.form.value.name"
            id="sc-name"
            class="input"
            :class="{ &quot;is-invalid&quot;: Z.bad('name') }"
            maxlength="60"
          >
        </div>
        <div class="field wide">
          <label for="sc-tg">{{ t('acops.col.targets') }}</label>
          <input
            v-model="Z.form.value.targets"
            id="sc-tg"
            class="input mono"
            :class="{ &quot;is-invalid&quot;: Z.bad('targets') }"
            placeholder="Z-01, RS-01, AC-201"
          >
        </div>
        <div class="field">
          <label for="sc-days">{{ t('acops.col.days') }}</label>
          <select v-model="Z.form.value.days" id="sc-days" class="select">
            <option v-for="(e, n) in A" :key="n" :value="n">{{ e }}</option>
          </select>
        </div>
        <div class="field">
          <label for="sc-on">{{ t('acops.col.on') }}</label>
          <input
            v-model="Z.form.value.on"
            id="sc-on"
            type="time"
            class="input"
            :class="{ &quot;is-invalid&quot;: Z.bad('on') }"
          >
        </div>
        <div class="field">
          <label for="sc-off">{{ t('acops.col.off') }}</label>
          <input
            v-model="Z.form.value.off"
            id="sc-off"
            type="time"
            class="input"
            :class="{ &quot;is-invalid&quot;: Z.bad('off') }"
          >
        </div>
        <div class="field">
          <label for="sc-mode">Mode</label>
          <select v-model="Z.form.value.mode" id="sc-mode" class="select">
            <option v-for="(e, n) in k" :key="n" :value="n">{{ e }}</option>
          </select>
        </div>
      </div>
      <div v-if="Z.err.value" class="note warn">
        <div>{{ Z.err.value }}</div>
      </div>
      <div class="ao-foot">
        <button type="button" class="btn" @click="Z.close()">{{ t('common.cancel') }}</button>
        <button type="button" class="btn btn-primary" :disabled="Z.saving.value" @click="_e">
          <IconCheck class="ic ic-sm" aria-hidden="true" />{{ t('common.save') }}</button>
      </div>
    </section>
    <section class="card fill fill-auto">
      <template v-if="can('ac-schedule', 'edit')"></template>
      <div v-else class="note lock ao-lock">
        <IconLock class="ic" aria-hidden="true" />
        <div>{{ t('acops.lock.master') }}</div>
      </div>
      <AcOpsTable
        :title="t('menu.ac-schedule')"
        :columns="me"
        :rows="X.state?.schedules ?? []"
        :row-key="e => e.id"
        select="single"
        :loading="!X.state"
        v-model:selected="Q"
      >
        <template #actions>
          <button type="button" class="btn btn-primary" :disabled="!can('ac-schedule', 'create')" @click="he">
            <IconPlus class="ic ic-sm" aria-hidden="true" />{{ t('acops.add') }}</button>
          <button type="button" class="btn" :disabled="!can('ac-schedule', 'edit') || !$" @click="ge">
            <IconPencil class="ic ic-sm" aria-hidden="true" />{{ t('common.edit') }}</button>
          <button type="button" class="btn" :disabled="!can('ac-schedule', 'edit') || !$" @click="ve">
            <IconPowerOff class="ic ic-sm" aria-hidden="true" />{{ $?.active === false ? t('acops.activate') : t('acops.deactivate') }}</button>
        </template>
        <template #cell-name="{ row }">
          <b>{{ row.name }}</b>
        </template>
        <template #cell-active="{ row: e }">
          <span class="st" :class="e.active ? 'st-ok' : 'st-off'">{{ e.active ? 'Active' : 'Inactive' }}</span>
        </template>
      </AcOpsTable>
    </section>
  </div>
</template>
