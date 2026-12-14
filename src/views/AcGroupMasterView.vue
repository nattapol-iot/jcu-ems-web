<script>
var F = {
  class: 'field',
}
</script>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { acOpsApi } from '../api/acOps.js'
import { errorMessage } from '../api/error.js'
import BaseAlert from '../components/base/BaseAlert.vue'
import AcOpsTable from '../components/common/AcOpsTable.vue'
import { IconCheck, IconLock, IconPencil, IconPlus } from '../components/icons.js'
import { useAcOpsEditor } from '../composables/useAcOpsEditor.js'
import { useI18n } from '../composables/useI18n.js'
import { ie as _, w as g } from '../lib/bms.js'
import { useAcopsStore } from '../stores/acops.js'
import { usePermission } from '../stores/bms.js'
const { t } = useI18n()
const { can } = usePermission()
const J = useAcopsStore()
onMounted(() => void J.load())
const Y = useAcOpsEditor()
const X = ref('')
const Z = ref([])
const Q = computed(() => J.state?.groups.find((e) => e.id === Z.value[0]) ?? null)
const de = computed(() => (J.state?.groups ?? []).filter((e) => !X.value || g[e.id]?.floorId === X.value))
const fe = (e) => (g[e.id] ? (g[e.id].floorId === 'F1' ? '1F' : '2F') : '—')
const pe = (e) => _[g[e.id]?.areaId ?? '']?.name ?? '—'
const me = computed(() => [
  {
    key: '#',
    label: '#',
    num: true,
    plain: true,
  },
  {
    key: 'id',
    label: 'Group code',
    cls: 'tagcell',
  },
  {
    key: 'name',
    label: t('acops.col.groupName'),
  },
  {
    key: 'no',
    label: 'Group no. (nnn)',
    text: (e) => String(e.no).padStart(3, '0'),
    cls: 'mono',
  },
  {
    key: 'port',
    label: 'DIII port',
    text: (e) => `DIII-${e.port}`,
  },
  {
    key: 'addr',
    label: 'Group address',
    cls: 'mono',
  },
  {
    key: 'floor',
    label: t('acops.floor'),
    text: fe,
  },
  {
    key: 'area',
    label: t('acops.col.area'),
    text: pe,
  },
  {
    key: 'rcLock',
    label: 'RC lock',
    text: (e) => (e.rcLock ? 'Yes' : 'No'),
  },
])
const he = () => Math.max(0, ...(J.state?.groups ?? []).map((e) => e.no)) + 1
const ge = () =>
  Y.open(
    {
      id: '',
      name: '',
      no: he(),
      port: 2,
      addr: '',
      rcLock: false,
    },
    null,
  )
const $ = () =>
  Q.value &&
  Y.open(
    {
      ...Q.value,
    },
    Q.value.id,
  )
const _e = () =>
  Y.save((e, t_) =>
    acOpsApi.saveGroup(
      {
        ...e,
        no: +e.no,
        port: +e.port,
      },
      t_,
    ),
  )
</script>

<template>
  <div class="pg-fit">
    <BaseAlert
      v-if="J.error"
      :message="errorMessage(J.error)"
      :keeps-input="false"
      class="mb-3"
      @retry="J.load()"
    />
    <section v-if="Y.form.value" class="card ao-ed">
      <div class="card-h">
        <h2>
          <IconPlus class="ic ic-sm" aria-hidden="true" />{{ Y.origKey.value ? t('acops.editTitle', { id: Y.origKey.value }) : t('acops.addTitle') }}</h2>
      </div>
      <div class="ao-form">
        <div class="field">
          <label for="gm-id">Group code</label>
          <input
            v-model="Y.form.value.id"
            id="gm-id"
            class="input mono"
            :class="{ &quot;is-invalid&quot;: Y.bad('id') }"
            :disabled="!!Y.origKey.value"
            placeholder="AC-214"
          >
        </div>
        <div class="field">
          <label for="gm-name">{{ t('acops.col.groupName') }}</label>
          <input
            v-model="Y.form.value.name"
            id="gm-name"
            class="input"
            :class="{ &quot;is-invalid&quot;: Y.bad('name') }"
            maxlength="60"
          >
        </div>
        <div class="field">
          <label for="gm-no">Group no. (1–256)</label>
          <input
            v-model.number="Y.form.value.no"
            id="gm-no"
            type="number"
            min="1"
            max="256"
            class="input"
            :class="{ &quot;is-invalid&quot;: Y.bad('no') }"
          >
        </div>
        <div class="field">
          <label for="gm-port">DIII port</label>
          <select v-model.number="Y.form.value.port" id="gm-port" class="select">
            <option v-for="e in 4" :key="e" :value="e">DIII-{{ e }}</option>
          </select>
        </div>
        <div class="field">
          <label for="gm-addr">Group address</label>
          <input
            v-model="Y.form.value.addr"
            id="gm-addr"
            class="input mono"
            :class="{ &quot;is-invalid&quot;: Y.bad('addr') }"
            placeholder="2-13"
          >
        </div>
        <div class="field">
          <label for="gm-rc">RC lock</label>
          <select v-model="Y.form.value.rcLock" id="gm-rc" class="select">
            <option :value="false">No</option>
            <option :value="true">Yes</option>
          </select>
        </div>
      </div>
      <div v-if="Y.err.value" class="note warn">
        <div>{{ Y.err.value }}</div>
      </div>
      <div class="ao-foot">
        <button type="button" class="btn" @click="Y.close()">{{ t('common.cancel') }}</button>
        <button type="button" class="btn btn-primary" :disabled="Y.saving.value" @click="_e">
          <IconCheck class="ic ic-sm" aria-hidden="true" />{{ t('common.save') }}</button>
      </div>
    </section>
    <section class="card fill fill-auto">
      <template v-if="can('ac-group', 'edit')"></template>
      <div v-else class="note lock ao-lock">
        <IconLock class="ic" aria-hidden="true" />
        <div>{{ t('acops.lock.master') }}</div>
      </div>
      <AcOpsTable
        :title="t('menu.ac-group')"
        :columns="me"
        :rows="de"
        :row-key="e => e.id"
        select="single"
        :total="J.state?.groups.length"
        :loading="!J.state"
        v-model:selected="Z"
      >
        <template #filters>
          <div class="field">
            <label for="gm-floor">{{ t('acops.floor') }}</label>
            <select v-model="X" id="gm-floor" class="select">
              <option value>{{ t('acops.allFloors') }}</option>
              <option value="F1">1F</option>
              <option value="F2">2F</option>
            </select>
          </div>
        </template>
        <template #actions>
          <button type="button" class="btn btn-primary" :disabled="!can('ac-group', 'create')" @click="ge">
            <IconPlus class="ic ic-sm" aria-hidden="true" />{{ t('acops.add') }}</button>
          <button type="button" class="btn" :disabled="!can('ac-group', 'edit') || !Q" @click="$">
            <IconPencil class="ic ic-sm" aria-hidden="true" />{{ t('common.edit') }}</button>
        </template>
      </AcOpsTable>
    </section>
  </div>
</template>
