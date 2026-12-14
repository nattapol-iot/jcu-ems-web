<script>
var k = {
    class: 'pg-fit',
  },
  st = {
    key: 3,
    class: 'note ok',
  }
</script>

<script setup>
import { computed, nextTick, ref } from 'vue'
import { errorMessage } from '../api/error.js'
import BmsSkeleton from '../components/bms/BmsSkeleton.vue'
import {
  IconCheck,
  IconCheckCircle,
  IconChevronDown,
  IconChevronRight,
  IconDownload,
  IconEnergy,
  IconGroup,
  IconInfo,
  IconLock,
  IconPlus,
  IconRotate,
  IconWarn,
  IconX,
} from '../components/icons.js'
import { useBmsActions } from '../composables/useBmsActions.js'
import { useI18n } from '../composables/useI18n.js'
import { useToast } from '../composables/useToast.js'
import { F as ge, S as y, V as _e, e as he, q as _, w as v } from '../lib/bms.js'
import { Ml as C, Nl as ye, Ol as x, kl as b } from '../lib/energy.js'
import { bmsApi, useBms, useBmsPermissions, useBmsUiStore } from '../stores/bms.js'
import { useBmsDataStore } from '../stores/bmsData.js'
const { t } = useI18n()
const { snapshot, store } = useBms()
const St = useBmsPermissions()
const Ct = useBmsActions()
const L = useBmsUiStore()
const R = useBmsDataStore()
const z = useToast()
const B = computed(() => St.canGroups())
const V = computed(() => snapshot.value?.energy)
const H = computed(() => V.value?.groups ?? [])
const U = computed(() => (V.value ? C(V.value) : null))
const W = computed(() => !!snapshot.value && R.ready())
const G = computed(() => (snapshot.value ? Date.parse(snapshot.value.at) : Date.now()))
const K = (e) => (W.value ? (R.summaryFor(e, ge(G.value), G.value, true)?.kwh ?? null) : null)
const q = computed(() => K(y))
const J = (e) => (W.value ? e.meters.reduce((e, t_) => e + (K(t_) || 0), 0) : null)
const Y = ref(false)
async function X(e, t_2, n) {
  if (!B.value) return (z.error(t('eg.noPermission')), false)
  Y.value = true
  try {
    const r = await bmsApi.saveEnergyConfig(e, t_2)
    store.patch({
      energy: r,
    })
    if (n) z.success(n)
    return true
  } catch (e) {
    z.error(errorMessage(e))
    return false
  } finally {
    Y.value = false
  }
}
const Z = () =>
  structuredClone({
    ...V.value,
    groups: V.value.groups.map((e) => ({
      ...e,
      meters: [...e.meters],
    })),
  })
function Q(e) {
  const t_3 = Z()
  const n = e(t_3.groups)
  if (n) t_3.groups = n
  return t_3
}
async function wt() {
  const e = new Set(H.value.map((e) => e.color))
  const t_4 = {
    id: 'g-' + Math.random().toString(36).slice(2, 8),
    name: t('eg.newGroup', {
      n: H.value.length + 1,
    }),
    color: b.find((t_5) => !e.has(t_5)) ?? b[H.value.length % b.length],
    meters: [],
  }
  if (await X(Q((e) => void e.push(t_4)))) {
    await nextTick()
    const e = document.getElementById(`eg-name-${t_4.id}`)
    e?.focus()
    e?.select()
  }
}
function Tt(e, t_6) {
  const n = t_6.trim() || e.name
  if (n !== e.name) X(Q((t_7) => void (t_7.find((t_8) => t_8.id === e.id).name = n)))
}
const Et = (e, t_9) => void X(Q((n) => void (n.find((t_10) => t_10.id === e.id).color = t_9)))
function $(e, t_11) {
  X(
    Q((n) => {
      const r = n.findIndex((t_12) => t_12.id === e.id)
      const i = r + t_11
      if (!(r < 0 || i < 0 || i >= n.length)) [n[r], n[i]] = [n[i], n[r]]
    }),
  )
}
function Dt(e) {
  if (!B.value) return z.error(t('eg.noPermission'))
  L.dialog = {
    kind: 'ask',
    title: t('eg.delTitle'),
    msg: t('eg.delMsg', {
      name: e.name,
      n: e.meters.length,
    }),
    ok: t('eg.delTitle'),
    fn: () => void X(Q((t_13) => t_13.filter((t_14) => t_14.id !== e.id))),
  }
}
function Ot(e, t_15) {
  X(
    Q((n) => {
      const r = n.find((t_16) => t_16.id === e.id)
      r.meters = r.meters.includes(t_15) ? r.meters.filter((e) => e !== t_15) : [...r.meters, t_15]
    }),
  )
}
const kt = [
  {
    k: 'on',
    label: 'On-peak (฿ / kWh)',
  },
  {
    k: 'off',
    label: 'Off-peak (฿ / kWh)',
  },
  {
    k: 'ft',
    label: 'Ft (฿ / kWh)',
  },
  {
    k: 'ef',
    label: 'Emission factor (kgCO₂e / kWh)',
  },
]
function At(e, t_17) {
  const n = parseFloat(t_17)
  if (!Number.isFinite(n) || n < 0 || n > 1000) return z.error(t('eg.badValue'))
  const r = Z()
  r.tou = {
    ...r.tou,
    [e]: Math.round(n * 10000) / 10000,
  }
  X(r)
}
function jt() {
  const e = Z()
  e.tou = {
    ...ye,
  }
  X(e, void 0, t('eg.touReset'))
}
function Mt() {
  const e = JSON.stringify(
    {
      v: 1,
      site: he.project,
      exported: new Date().toISOString(),
      groups: H.value,
      tou: V.value?.tou,
    },
    null,
    2,
  )
  const t_18 = document.createElement('a')
  t_18.href = URL.createObjectURL(
    new Blob([e], {
      type: 'application/json',
    }),
  )
  t_18.download = `jcu-energy-groups-${_e(Date.now())}.json`
  document.body.appendChild(t_18)
  t_18.click()
  t_18.remove()
  setTimeout(() => URL.revokeObjectURL(t_18.href), 1000)
  z.success(t('eg.exported'))
}
async function Nt(e) {
  const t_19 = e.target
  const n = t_19.files?.[0]
  if (((t_19.value = ''), !n)) return
  let r = null
  try {
    r = JSON.parse(await n.text())
  } catch {
    return z.error(t('plan2d.badJson'))
  }
  if (!r || !Array.isArray(r.groups)) return z.error(t('eg.noGroups'))
  const i = Z()
  i.groups = r.groups
  if (r.tou && typeof r.tou == 'object')
    i.tou = {
      ...i.tou,
      ...Object.fromEntries(
        Object.entries(r.tou)
          .filter(([e, t_20]) => e in i.tou && Number.isFinite(+t_20) && +t_20 >= 0 && +t_20 <= 1000)
          .map(([e, t_21]) => [e, +t_21]),
      ),
    }
  await X(
    i,
    `import:${n.name}`,
    t('eg.imported', {
      n: r.groups.length,
    }),
  )
}
function Pt() {
  if (!B.value) return z.error(t('eg.noPermission'))
  L.dialog = {
    kind: 'ask',
    title: t('eg.resetTitle'),
    msg: t('eg.resetMsg'),
    ok: t('eg.resetTitle'),
    fn: async () => {
      await X(Z(), 'reset', t('eg.resetDone'))
    },
  }
}
</script>

<template>
  <div class="pg-fit">
    <div class="page-head">
      <div>
        <h1>{{ t('eg.title') }}</h1>
        <p>{{ t('eg.sub') }}</p>
      </div>
      <div class="right row" style="gap: 8px">
        <button type="button" class="btn" @click="Ct.gotoPath('/analytics/energy-summary')">
          <IconEnergy class="ic ic-sm" aria-hidden="true" />{{ t('eg.toSummary') }}</button>
        <button type="button" class="btn btn-primary" :disabled="!B || Y" @click="wt">
          <IconPlus class="ic ic-sm" aria-hidden="true" />{{ t('eg.add') }}</button>
      </div>
    </div>
    <template v-if="B"></template>
    <div v-else class="note">
      <IconLock class="ic" aria-hidden="true" />
      <div>{{ t('eg.noPermission') }}</div>
    </div>
    <BmsSkeleton v-if="!V || !U" layout="cards" :n="8" />
    <div v-else class="eg-layout fill-row">
      <div class="eg-list scroll-y">
        <template v-if="H.length">
          <div class="eg-cards">
            <div v-for="(i, o) in H" :key="i.id" class="eg-card" :style="{ borderLeftColor: i.color }">
              <div class="row" style="gap: 6px">
                <input
                  :id="`eg-name-${i.id}`"
                  class="input eg-name"
                  :value="i.name"
                  :title="i.name"
                  maxlength="60"
                  :aria-label="t('eg.nameAria')"
                  :disabled="!B"
                  @change="Tt(i, $event.target.value)"
                >
                <button
                  type="button"
                  class="icon-btn ghost"
                  data-d="-1"
                  :aria-label="t('eg.up', { name: i.name })"
                  :disabled="o === 0 || !B"
                  @click="$(i, -1)"
                >
                  <IconChevronRight class="ic ic-sm" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  class="icon-btn ghost"
                  :aria-label="t('eg.down', { name: i.name })"
                  :disabled="o === H.length - 1 || !B"
                  @click="$(i, 1)"
                >
                  <IconChevronDown class="ic ic-sm" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  class="icon-btn ghost"
                  :aria-label="t('eg.delAria', { name: i.name })"
                  :disabled="!B"
                  @click="Dt(i)"
                >
                  <IconX class="ic ic-sm" aria-hidden="true" />
                </button>
              </div>
              <div class="row" style="gap: 5px; margin-top: 8px">
                <button
                  v-for="t_23 in b"
                  :key="t_23"
                  type="button"
                  class="sw-pick"
                  :class="{ on: i.color === t_23 }"
                  :style="{ background: t_23 }"
                  :aria-label="t('eg.colorAria', { c: t_23 })"
                  :aria-pressed="i.color === t_23"
                  :disabled="!B"
                  @click="Et(i, t_23)"
                ></button>
              </div>
              <div class="small muted" style="margin-top: 8px">
                {{ t('eg.nMeters', { n: i.meters.length }) }} <template v-if="J(i) == null"></template>
                <template v-else>
                  · {{ t('eg.thisMonth') }} <b class="num" style="color: var(--text)">{{ _(J(i), 0) }}</b> kWh<template v-if="q"> · {{ _(J(i) / q * 100, 1) }}%</template>
                </template>
              </div>
            </div>
          </div>
          <section class="card">
            <div class="card-h">
              <h2>{{ t('eg.matrixTitle') }}</h2>
              <span class="small muted">{{ t('eg.matrixHint') }}</span>
            </div>
            <div class="tbl-x">
              <table class="sum-tbl eg-matrix">
                <thead>
                  <tr>
                    <th style="text-align: left">{{ t('pm.col.meter') }}</th>
                    <th style="text-align: left">{{ t('eg.col.name') }}</th>
                    <th>{{ t('pm.col.month') }}</th>
                    <th v-for="e in H" :key="e.id" class="eg-gcol" :title="e.name">
                      <span class="sw-dot" :style="{ background: e.color }"></span>
                      <span class="eg-gname">{{ e.name }}</span>
                    </th>
                    <th>{{ t('eg.col.status') }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="i in x" :key="i" :class="{ dup: U.groupsOf(i).length > 1, none: !U.groupsOf(i).length }">
                    <td class="tagcell">{{ i }}</td>
                    <td style="text-align: left">
                      {{ v[i]?.name }}<div class="small muted">{{ v[i]?.meter?.scope }}</div>
                    </td>
                    <td class="num">{{ W ? _(K(i), 0) : '…' }}</td>
                    <td v-for="t_24 in H" :key="t_24.id" class="eg-cell" :class="{ on: t_24.meters.includes(i) }">
                      <input
                        type="checkbox"
                        :checked="t_24.meters.includes(i)"
                        :disabled="!B || Y"
                        :aria-label="t('eg.inGroup', { m: i, name: t_24.name })"
                        :style="{ accentColor: t_24.color }"
                        @change="Ot(t_24, i)"
                      >
                    </td>
                    <td>
                      <span v-if="U.groupsOf(i).length > 1" class="st st-warn">
                        <IconWarn class="ic" aria-hidden="true" />{{ t('eg.dupN', { n: U.groupsOf(i).length }) }}</span>
                      <span v-else-if="U.groupsOf(i).length" class="st st-ok">
                        <IconCheck class="ic" aria-hidden="true" />
                      </span>
                      <span v-else class="st st-plain">{{ t('eg.notYet') }}</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </template>
        <section v-else class="card">
          <div class="empty">
            <IconGroup class="ic" aria-hidden="true" />
            <b>{{ t('eg.emptyTitle') }}</b>
            <span>{{ t('eg.emptyText') }}</span>
          </div>
        </section>
      </div>
      <div class="eg-side scroll-y">
        <section class="card">
          <div class="card-h">
            <h3>{{ t('eg.checkTitle') }}</h3>
          </div>
          <div class="card-b" style="display: grid; gap: 10px">
            <div v-if="U.duplicates.length" class="note warn">
              <IconWarn class="ic" aria-hidden="true" />
              <div>
                <b>{{ t('eg.dupTitle', { n: U.duplicates.length }) }}</b> — {{ t('eg.dupText') }} <div v-for="e in U.duplicates" :key="e">
                  <span class="mono">{{ e }}</span> ({{ U.groupsOf(e).map(e => e.name).join(', ') }})</div>
              </div>
            </div>
            <div v-else class="note ok">
              <IconCheckCircle class="ic" aria-hidden="true" />
              <div>{{ t('eg.noDup') }}</div>
            </div>
            <div v-if="U.unassigned.length" class="note">
              <IconInfo class="ic" aria-hidden="true" />
              <div>
                <b>{{ t('eg.unTitle', { n: U.unassigned.length }) }}</b>
                <div v-for="n in U.unassigned" :key="n">
                  <span class="mono">{{ n }}</span> {{ v[n]?.name }}</div>
                <div class="small muted">{{ t('eg.unHint') }}</div>
              </div>
            </div>
            <div v-else class="note ok">
              <IconCheckCircle class="ic" aria-hidden="true" />
              <div>{{ t('eg.allGrouped', { n: x.length }) }}</div>
            </div>
            <div class="small muted">{{ t('eg.mainNote', { main: y }) }}</div>
          </div>
        </section>
        <section class="card">
          <div class="card-h">
            <h3>{{ t('eg.touTitle') }}</h3>
          </div>
          <div class="card-b ea-cfg">
            <div v-for="e in kt" :key="e.k" class="field">
              <label :for="`ea-cfg-${e.k}`">{{ e.label }}</label>
              <input
                :id="`ea-cfg-${e.k}`"
                class="input"
                type="number"
                min="0"
                step="0.0001"
                :value="V.tou[e.k]"
                :disabled="!B"
                @change="At(e.k, $event.target.value)"
              >
            </div>
            <div class="small muted">{{ t('eg.touNote') }}</div>
            <button type="button" class="btn btn-sm" :disabled="!B" @click="jt">
              <IconRotate class="ic ic-sm" aria-hidden="true" />{{ t('eg.defaults') }}</button>
          </div>
        </section>
        <section class="card">
          <div class="card-h">
            <h3>{{ t('eg.files') }}</h3>
          </div>
          <div class="card-b row wrap" style="gap: 8px">
            <button type="button" class="btn btn-sm" @click="Mt">
              <IconDownload class="ic ic-sm" aria-hidden="true" />Export</button>
            <label class="btn btn-sm" :class="{ &quot;is-disabled&quot;: !B }" for="eg-import">
              <IconPlus class="ic ic-sm" aria-hidden="true" />Import</label>
            <input id="eg-import" type="file" accept="application/json,.json" hidden :disabled="!B" @change="Nt">
            <button type="button" class="btn btn-sm" :disabled="!B" @click="Pt">{{ t('eg.defaults') }}</button>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>
