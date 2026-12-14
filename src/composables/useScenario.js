import { bmsApi, useBmsStore, useBmsUiStore } from '../stores/bms.js'
import { JM, qM } from '../lib/demoMode.js'
import { useI18n } from './useI18n.js'

export function useScenario() {
  const store = useBmsStore()
  const ui = useBmsUiStore()
  const { t } = useI18n()
  async function apply(id) {
    await bmsApi.applyScenario(id)
    qM.value = true
    JM()
    await store.refresh()
    // A poll started before the switch can still contain the previous scenario.
    if (store.snapshot?.scenarioId !== id) await store.refresh()
    if (store.snapshot?.scenarioId !== id) throw new Error(t('scenario.failedSwitch'))
    ui.clearAllDrafts()
  }
  return { apply }
}
