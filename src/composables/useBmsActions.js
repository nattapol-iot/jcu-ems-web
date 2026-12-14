import { useRouter } from 'vue-router'
import { errorMessage } from '../api/error.js'
import { useI18n } from './useI18n.js'
import { useToast } from './useToast.js'
import { K as Rt, T as sn, W as vn, w as Ht } from '../lib/bms.js'
import { kc } from '../lib/trendPoints.js'
import { bmsApi, useBmsPermissions, useBmsStore, useBmsText, useBmsUiStore } from '../stores/bms.js'
function useBmsActions() {
  const e = useRouter()
  const t = useBmsUiStore()
  const n = useBmsStore()
  const r = useToast()
  const { t: i } = useI18n()
  const { bt: a } = useBmsText()
  const o = useBmsPermissions()
  const s = () => e.currentRoute.value.path
  async function c(n) {
    const a = Ht[n]
    if (a) {
      if (s() === '/monitoring/floor-plan-3d') {
        t.v3d.area = a.areaId
        if (t.v3d.floors !== 'both' && t.v3d.floors !== a.floorId) t.v3d.floors = a.floorId
        t.openFp(n)
      } else {
        if (t.floor.id !== a.floorId) t.floor.vb = null
        t.floor.id = a.floorId
        t.floor.area = a.areaId
        if (s() !== '/monitoring/floor-plan') await e.push('/monitoring/floor-plan')
        t.openFp(n)
      }
    } else {
      if (s() !== '/monitoring/network') await e.push('/monitoring/network')
      r.info(i('bmsUi.commLevel'))
    }
  }
  async function l(n, r) {
    if (t.floor.id !== n) t.floor.vb = null
    t.floor.id = n
    t.floor.area = r
    await e.push('/monitoring/floor-plan')
  }
  async function u(e) {
    const t = n.snapshot?.alarms.find((t) => t.id === e)
    if (t) await c(t.deviceId)
  }
  async function d(r) {
    const i = n.snapshot?.alarms.find((e) => e.id === r)
    t.closeFp()
    await e.push({
      path: '/monitoring/alarm-center',
      query: {
        tab: i && (i.active || !i.acked) ? 'current' : 'all',
        q: i?.deviceId ?? '',
      },
    })
  }
  async function f(n) {
    const r = Ht[n]
    const i = kc(r)
    if (r && i.length) {
      t.tr.series = (['ac', 'temp'].includes(r.type) ? i.slice(0, 2) : i.slice(0, 1)).map((e) => ({
        dev: r.id,
        point: e.p,
      }))
      t.tr.addDev = r.id
      t.closeFp()
      await e.push('/analytics/trend')
    }
  }
  async function p(n) {
    t.en.scope = n
    t.closeFp()
    await e.push('/analytics/power-meter')
  }
  async function m(n) {
    Object.assign(t.eq, {
      q: '',
      type: n.type ?? '',
      floor: '',
      area: '',
      status: n.status ?? '',
      via: n.via ?? '',
    })
    await e.push('/monitoring/equipment')
  }
  async function h(e) {
    return o.canAck()
      ? e.some((e) => {
          const t = n.snapshot?.alarms.find((t) => t.id === e)
          return !!t && !!Ht[t.deviceId]?.type.startsWith('fire')
        })
        ? ((t.dialog = {
            kind: 'fireAck',
            ids: e,
          }),
          false)
        : g(e, false)
      : (r.error(i('bmsUi.noAckPermission')), false)
  }
  async function g(e, t) {
    try {
      const { n: a } = await bmsApi.ackAlarms(e)
      await n.refresh()
      r.success(
        i(t ? 'bmsUi.ackedFire' : 'bmsUi.acked', {
          n: a,
        }),
      )
      return true
    } catch (e) {
      r.error(errorMessage(e))
      return false
    }
  }
  function _(e) {
    const t = n.snapshot
    const r = Ht[e]
    if (!r || r.type !== 'ac')
      return {
        key: 'bms.reason.monitoringOnly',
      }
    if (!o.canControl())
      return {
        key: 'bms.reason.noPermission',
      }
    if (!t || !t.gateway.connected)
      return {
        key: 'bms.reason.gatewayDown',
      }
    const i = n.model?.pathDownFor(r)
    if (i)
      return {
        key: 'bms.reason.pathDown',
        params: {
          name: sn[i]?.name ?? i,
        },
      }
    const a = t.devices[e]
    if (!a || a.quality === 'offline')
      return {
        key: 'bms.reason.offline',
      }
    if (a.awaiting)
      return {
        key: 'bms.reason.awaiting',
      }
    if (a.quality !== 'good')
      return {
        key: 'bms.reason.notFresh',
        params: {
          time: vn(Rt(a.lastUpdated)),
        },
      }
    const s = t.commands[e]
    return s && (s.status === 'sending' || s.status === 'pending')
      ? {
          key: 'bms.reason.pendingCmd',
        }
      : null
  }
  const v = (e) => {
    const t = _(e)
    return t ? a(t) : null
  }
  async function y(e) {
    const a = t.changesOf(n.snapshot, e)
    if (!Object.keys(a).length) {
      t.clearDraft(e)
      return
    }
    const o = v(e)
    if (o) r.error(o)
    else
      try {
        await bmsApi.sendCommand(e, a)
        t.clearDraft(e)
        t.review = null
        await n.refresh()
        r.info(
          i('bmsUi.cmdSent', {
            id: e,
          }),
        )
      } catch (e) {
        r.error(errorMessage(e))
      }
  }
  async function b(e) {
    if (!o.canSettings()) {
      r.error(
        a({
          key: 'bms.reason.noPermission',
        }),
      )
      return
    }
    const t = _(e)
    if (t && t.key !== 'bms.reason.noPermission') r.error(a(t))
    else
      try {
        await bmsApi.sendCommand(e, {
          filter: false,
        })
        await n.refresh()
        r.info(
          i('bmsUi.cmdSent', {
            id: e,
          }),
        )
      } catch (e) {
        r.error(errorMessage(e))
      }
  }
  async function x(t) {
    if (e.currentRoute.value.path !== t) await e.push(t)
  }
  return {
    gotoPath: x,
    locate: c,
    gotoArea: l,
    alarmLocate: u,
    gotoAlarm: d,
    trendOf: f,
    energyOf: p,
    eqFilter: m,
    ackFlow: h,
    ackNow: g,
    controlBlock: v,
    controlBlockText: _,
    sendDraft: y,
    resetFilter: b,
  }
}
export { useBmsActions }
