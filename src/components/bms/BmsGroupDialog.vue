<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { errorMessage } from '../../api/error.js'
import BmsStatusChip from './BmsStatusChip.vue'
import {
  IconCheck,
  IconCheckCircle,
  IconClock,
  IconGroup,
  IconHourglass,
  IconInfo,
  IconLock,
  IconMinus,
  IconPlus,
  IconWarn,
  IconX,
  IconXCircle,
} from '../icons.js'
import { useBmsActions } from '../../composables/useBmsActions.js'
import { useI18n } from '../../composables/useI18n.js'
import { useToast } from '../../composables/useToast.js'
import { G as zt, K as Rt, _ as en, c as tn, he as fn, q as Bt, te as Ut } from '../../lib/bms.js'
import { xu } from '../../lib/bmsStatus.js'
import { bmsApi, useBmsPermissions, useBmsStore, useBmsText, useBmsUiStore } from '../../stores/bms.js'
const t = useBmsUiStore()
const n = useBmsStore()
const { snapshot, model } = storeToRefs(n)
const { t: a } = useI18n()
const { tr, floorName } = useBmsText()
const l = useBmsActions()
const u = useBmsPermissions()
const d = useToast()
const f = computed(() => t.group)
const p = en.filter((e) => e.type === 'ac')
const m = ['select', 'set', 'review', 'result']
const h = computed(() => (f.value ? m.indexOf(f.value.step) : 0))
const g = computed(() => (f.value ? [...f.value.targets] : []))
const _ = computed(() => p.filter((e) => l.controlBlock(e.id)))
const v = computed(() => (f.value ? xu(f.value.changes, tr) : ''))
const y = computed(() =>
  u.canControl()
    ? snapshot.value?.gateway.connected
      ? snapshot.value?.paths.DIII && !snapshot.value.paths.DIII.connected
        ? a('groupDlg.diiiDown')
        : ''
      : a('bms.reason.gatewayDown')
    : a('bms.reason.noPermission'),
)
function x(e) {
  if (!f.value) return
  const n = p.filter((e) => !l.controlBlock(e.id))
  f.value.targets = new Set(
    e === 'none' ? [] : e === 'all' ? n.map((e) => e.id) : n.filter((t) => t.floorId === e).map((e) => e.id),
  )
  t.touchGroup()
}
function S(e, n) {
  if (f.value) {
    if (n) {
      f.value.targets.add(e)
    } else f.value.targets.delete(e)
    t.touchGroup()
  }
}
function C(e) {
  if (f.value) {
    f.value.step = e
    t.touchGroup()
  }
}
const w = computed(() => {
  const e = g.value.map((e) => Ut[en.find((t) => t.id === e)?.profile ?? ''])
  if (!e.length || e.some((e) => !e)) return null
  const t = e
  const n = (e) =>
    t.every((t) => t[e].write)
      ? t[0][e].options.filter((n) => t.every((t) => t[e].options.some((e) => e.v === n.v)))
      : null
  return {
    setpoint: t.every((e) => e.setpoint.write)
      ? {
          min: Math.max(...t.map((e) => e.setpoint.min)),
          max: Math.min(...t.map((e) => e.setpoint.max)),
          step: Math.max(...t.map((e) => e.setpoint.step)),
        }
      : null,
    mode: n('mode'),
    fan: n('fan'),
  }
})
function T(e, n) {
  if (!f.value) return
  const r = {
    ...f.value.changes,
  }
  if (n === void 0) {
    delete r[e]
  } else
    Object.assign(r, {
      [e]: n,
    })
  f.value.changes = r
  t.touchGroup()
}
function D(e) {
  const t = w.value?.setpoint
  if (f.value && t && f.value.changes.setpoint != null)
    T('setpoint', fn(Math.round((f.value.changes.setpoint + e * t.step) * 10) / 10, t.min, t.max))
}
async function O() {
  if (!f.value) return
  const e = `grp-${Date.now().toString(36)}`
  const r = g.value
  const i = {
    ...f.value.changes,
  }
  f.value.runId = e
  f.value.step = 'result'
  t.touchGroup()
  try {
    await Promise.all(r.map((t) => bmsApi.sendCommand(t, i, e)))
    await n.refresh()
  } catch (e) {
    d.error(errorMessage(e))
  }
}
const k = computed(() =>
  g.value.map((e) => {
    const t = snapshot.value?.commands[e]
    return {
      id: e,
      c: t && f.value && t.groupId === f.value.runId ? t : null,
    }
  }),
)
const A = (e) => k.value.filter((t) => t.c?.status === e).length
const j = computed(
  () => k.value.filter((e) => e.c && (e.c.status === 'pending' || e.c.status === 'sending')).length,
)
const M = computed(() =>
  k.value.filter((e) => e.c && (e.c.status === 'failed' || e.c.status === 'timeout')).map((e) => e.id),
)
function ee() {
  if (f.value) {
    f.value.targets = new Set(M.value.filter((e) => !l.controlBlock(e)))
    f.value.step = 'review'
    t.touchGroup()
  }
}
function te() {
  t.group = null
}
function ne() {
  if (f.value && f.value.step !== 'result') te()
}
const re = (e) => e ?? []
</script>

<template>
  <Teleport to="body">
    <div v-if="f" class="dialog-back" @click.self="ne">
      <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="g-title">
        <div class="dialog-h">
          <IconGroup class="ic" aria-hidden="true" />
          <h2 id="g-title">{{ a('groupDlg.title') }}</h2>
          <span class="tag mock">Mock</span>
          <button type="button" class="icon-btn right" :aria-label="a('common.close')" @click="te">
            <IconX class="ic" aria-hidden="true" />
          </button>
        </div>
        <div class="dialog-b">
          <div class="steps" :aria-label="a('groupDlg.steps')">
            <span v-for="(e, t) in m" :key="e" :class="{ on: t === h, done: t < h }">{{ t + 1 }}. {{ a(`groupDlg.step.${e}`) }}</span>
          </div>
          <template v-if="f.step === 'select'">
            <div v-if="y" class="note lock">
              <IconLock class="ic" aria-hidden="true" />
              <div>{{ y }}</div>
            </div>
            <div class="row wrap">
              <span class="small muted">{{ a('groupDlg.quick') }}</span>
              <button v-for="e in tn" :key="e.id" type="button" class="btn btn-sm" @click="x(e.id)">{{ e.name }}</button>
              <button type="button" class="btn btn-sm" @click="x('all')">{{ a('groupDlg.allOk') }}</button>
              <button type="button" class="btn btn-sm btn-ghost" @click="x('none')">{{ a('groupDlg.clear') }}</button>
            </div>
            <div class="target-list">
              <label v-for="e in p" :key="e.id" class="target" :class="{ dis: l.controlBlock(e.id) }">
                <input
                  type="checkbox"
                  :checked="f.targets.has(e.id)"
                  :disabled="!!l.controlBlock(e.id)"
                  @change="S(e.id, $event.target.checked)"
                >
                <span class="grow">
                  <b class="mono">{{ e.id }}</b> {{ e.name }} <div class="small muted">
                    {{ floorName(e.floorId) }} · <BmsStatusChip :status="model.rawState(e.id).status" :label="model.rawState(e.id).status === 'running' ? a('groupDlg.on') : undefined" />
                  </div>
                  <div v-if="l.controlBlock(e.id)" class="small" style="color: var(--st-alarm)">{{ a('groupDlg.cannot', { reason: l.controlBlock(e.id) ?? '' }) }}</div>
                </span>
              </label>
            </div>
          </template>
          <template v-else-if="f.step === 'set'">
            <div class="small">{{ a('groupDlg.setHint', { n: g.length }) }}</div>
            <div class="field">
              <span class="lbl">On / Off</span>
              <div class="seg">
                <button type="button" :aria-pressed="f.changes.power === undefined" @click="T('power', undefined)">{{ a('groupDlg.noChange') }}</button>
                <button type="button" :aria-pressed="f.changes.power === true" @click="T('power', true)">ON</button>
                <button type="button" :aria-pressed="f.changes.power === false" @click="T('power', false)">OFF</button>
              </div>
            </div>
            <div class="field">
              <span class="lbl">Setpoint {{ w?.setpoint ? a('groupDlg.spRange', { min: w.setpoint.min, max: w.setpoint.max }) : a('groupDlg.spNo') }}</span>
              <div class="row">
                <div class="seg">
                  <button type="button" :aria-pressed="f.changes.setpoint === undefined" @click="T('setpoint', undefined)">{{ a('groupDlg.noChange') }}</button>
                  <button
                    type="button"
                    :aria-pressed="f.changes.setpoint !== undefined"
                    :disabled="!w?.setpoint"
                    @click="T('setpoint', f.changes.setpoint ?? 25)"
                  >
                    {{ a('groupDlg.setValue') }}</button>
                </div>
                <template v-if="f.changes.setpoint === undefined"></template>
                <div v-else class="stepper">
                  <button type="button" :aria-label="a('fp.ac.spDown')" @click="D(-1)">
                    <IconMinus class="ic" aria-hidden="true" />
                  </button>
                  <output>{{ Bt(f.changes.setpoint, 1) }} °C</output>
                  <button type="button" :aria-label="a('fp.ac.spUp')" @click="D(1)">
                    <IconPlus class="ic" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
            <div class="field">
              <span class="lbl">
                Mode <template v-if="w?.mode"></template>
                <template v-else>
                  — <i>{{ a('groupDlg.modeNo') }}</i>
                </template>
              </span>
              <div class="seg">
                <button type="button" :aria-pressed="f.changes.mode === undefined" @click="T('mode', undefined)">{{ a('groupDlg.noChange') }}</button>
                <button v-for="e in re(w?.mode ?? null)" :key="e.v" type="button" :aria-pressed="f.changes.mode === e.v" @click="T('mode', e.v)">{{ e.label }}</button>
              </div>
            </div>
            <div class="field">
              <span class="lbl">
                Fan speed <template v-if="w?.fan"></template>
                <template v-else>
                  — <i>{{ a('groupDlg.fanNo') }}</i>
                </template>
              </span>
              <div class="seg">
                <button type="button" :aria-pressed="f.changes.fan === undefined" @click="T('fan', undefined)">{{ a('groupDlg.noChange') }}</button>
                <button v-for="e in re(w?.fan ?? null)" :key="e.v" type="button" :aria-pressed="f.changes.fan === e.v" @click="T('fan', e.v)">{{ e.label }}</button>
              </div>
            </div>
          </template>
          <template v-else-if="f.step === 'review'">
            <div class="note">
              <IconInfo class="ic" aria-hidden="true" />
              <div>
                <b>{{ a('groupDlg.reviewTitle') }}</b> — {{ a('groupDlg.reviewText', { what: v, n: g.length }) }}</div>
            </div>
            <div>
              <div class="lbl small muted" style="margin-bottom: 4px">{{ a('groupDlg.targets', { n: g.length }) }}</div>
              <div class="row wrap">
                <span v-for="e in g" :key="e" class="tag mono">{{ e }}</span>
              </div>
            </div>
            <div v-if="_.length">
              <div class="lbl small muted" style="margin-bottom: 4px">{{ a('groupDlg.excluded') }}</div>
              <ul style="margin: 0; padding-left: 18px">
                <li v-for="e in _" :key="e.id" class="small">
                  <span class="mono">{{ e.id }}</span> — {{ l.controlBlock(e.id) }}</li>
              </ul>
            </div>
            <div class="small muted">{{ a('groupDlg.reviewHint') }}</div>
          </template>
          <template v-else>
            <div class="row wrap">
              <BmsStatusChip status="normal" :label="a('groupDlg.okN', { n: A('confirmed') })" />
              <span class="st st-alarm">
                <IconXCircle class="ic" aria-hidden="true" />Failed {{ A('failed') }}</span>
              <span class="st st-alarm">
                <IconClock class="ic" aria-hidden="true" />Timeout {{ A('timeout') }}</span>
              <span class="st st-pending">
                <IconHourglass class="ic" aria-hidden="true" />{{ a('groupDlg.waitN', { n: j }) }}</span>
            </div>
            <div v-if="!j &amp;&amp; M.length &amp;&amp; A('confirmed')" class="note warn">
              <IconWarn class="ic" aria-hidden="true" />
              <div>
                <b>{{ a('groupDlg.partial') }}</b> — {{ a('groupDlg.partialText') }}</div>
            </div>
            <table class="tbl">
              <thead>
                <tr>
                  <th>
                    <span class="th">{{ a('groupDlg.col.unit') }}</span>
                  </th>
                  <th>
                    <span class="th">{{ a('groupDlg.col.cmd') }}</span>
                  </th>
                  <th>
                    <span class="th">{{ a('groupDlg.col.result') }}</span>
                  </th>
                  <th>
                    <span class="th">{{ a('groupDlg.col.detail') }}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="e in k"
                  :key="e.id"
                  tabindex="0"
                  style="cursor: pointer"
                  @click="t.openFp(e.id)"
                  @keydown.enter="t.openFp(e.id)"
                >
                  <td class="tagcell">{{ e.id }}</td>
                  <td class="small">{{ v }}</td>
                  <td>
                    <template v-if="e.c">
                      <span v-if="e.c.status === 'confirmed'" class="st st-ok">
                        <IconCheckCircle class="ic" aria-hidden="true" />Confirmed</span>
                      <span v-else-if="e.c.status === 'failed'" class="st st-alarm">
                        <IconXCircle class="ic" aria-hidden="true" />Failed</span>
                      <span v-else-if="e.c.status === 'timeout'" class="st st-alarm">
                        <IconClock class="ic" aria-hidden="true" />Timeout</span>
                      <span v-else class="st st-pending">
                        <IconHourglass class="ic" aria-hidden="true" />Pending</span>
                    </template>
                    <template v-else>—</template>
                  </td>
                  <td class="small">
                    <template v-if="e.c?.status === 'confirmed'">{{ a('groupDlg.readbackOk', { time: zt(Rt(e.c.finishedAt)) }) }}</template>
                    <template v-else-if="e.c?.status === 'failed'">{{ e.c.reason ? tr(e.c.reason.key, e.c.reason.params) : '' }}</template>
                    <template v-else-if="e.c?.status === 'timeout'">{{ a('groupDlg.noReadback') }}</template>
                    <template v-else-if="e.c">{{ a('groupDlg.waiting') }}</template>
                  </td>
                </tr>
              </tbody>
            </table>
          </template>
        </div>
        <div class="dialog-f">
          <template v-if="f.step === 'select'">
            <span class="small muted grow">{{ a('groupDlg.selectedN', { n: g.length }) }}</span>
            <button type="button" class="btn" @click="te">{{ a('common.cancel') }}</button>
            <button type="button" class="btn btn-primary" :disabled="!g.length || !u.canControl()" @click="C('set')">{{ a('groupDlg.next') }}</button>
          </template>
          <template v-else-if="f.step === 'set'">
            <button type="button" class="btn" @click="C('select')">{{ a('fp.foot.back') }}</button>
            <button type="button" class="btn btn-primary" :disabled="!Object.keys(f.changes).length" @click="C('review')">{{ a('fp.foot.review') }}</button>
          </template>
          <template v-else-if="f.step === 'review'">
            <button type="button" class="btn" @click="C('set')">{{ a('fp.foot.back') }}</button>
            <button type="button" class="btn btn-primary" @click="O">
              <IconCheck class="ic ic-sm" aria-hidden="true" />{{ a('groupDlg.confirmN', { n: g.length }) }}</button>
          </template>
          <template v-else>
            <button v-if="M.length &amp;&amp; !j" type="button" class="btn" @click="ee">{{ a('groupDlg.retry', { n: M.length }) }}</button>
            <button type="button" class="btn btn-primary" @click="te">{{ a('groupDlg.close') }}</button>
          </template>
        </div>
      </div>
    </div>
  </Teleport>
</template>
