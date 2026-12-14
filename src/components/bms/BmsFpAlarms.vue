<script setup>
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import BmsSeverityChip from './BmsSeverityChip.vue'
import { IconChevronRight } from '../icons.js'
import { useBmsActions } from '../../composables/useBmsActions.js'
import { useI18n } from '../../composables/useI18n.js'
import { G as zt, K as Rt, fe as Yt } from '../../lib/bms.js'
import { useBmsStore, useBmsText } from '../../stores/bms.js'
const props = defineProps({
  devIds: {},
})
const { t } = useI18n()
const { bt } = useBmsText()
const { snapshot, model } = storeToRefs(useBmsStore())
const s = useBmsActions()
const c = computed(() =>
  (snapshot.value?.alarms ?? []).filter((e) => props.devIds.includes(e.deviceId)).slice(0, 6),
)
</script>

<template>
  <ul v-if="c.length" class="mini-list" style="margin: -10px -12px">
    <li v-for="e in c" :key="e.id">
      <button type="button" @click="s.gotoAlarm(e.id)">
        <BmsSeverityChip :severity="e.severity" />
        <span class="grow">
          <div class="t1">
            {{ bt(e.message) }} <span v-if="model?.alarmUnconfirmed(e)" class="unc-tag" :title="t('alarmCenter.unconfirmedHint')">{{ t('alarmCenter.unconfirmed') }}</span>
          </div>
          <div class="t2">
            {{ Yt(Rt(e.startTs)) }} · {{ e.active ? t('fp.stillActive') : t('fp.rtnAt', { time: zt(Rt(e.rtnTs)) }) }} · <template v-if="e.acked">{{ t('banner.ackedBy', { name: e.ackBy ?? '' }) }}</template>
            <b v-else>{{ t('alarmCenter.unacked') }}</b>
          </div>
        </span>
        <IconChevronRight class="ic ic-sm" aria-hidden="true" />
      </button>
    </li>
  </ul>
  <div v-else class="muted small">{{ t('fp.noRelatedAlarms') }}</div>
</template>
