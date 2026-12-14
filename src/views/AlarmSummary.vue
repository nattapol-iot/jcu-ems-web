<script setup>
import { computed } from 'vue'
import { useI18n } from '../composables/useI18n.js'

const { t } = useI18n()
const selected = defineModel({ type: String, required: true })
const props = defineProps({
  rows: { type: Array, required: true },
  levels: { type: Array, required: true },
  history: Boolean,
})

const bars = computed(() => {
  const counts = new Map()
  for (const row of props.rows) {
    const { severity } = props.history ? row.a : row
    counts.set(severity, (counts.get(severity) || 0) + 1)
  }
  return props.levels.map(({ value, label }) => {
    const count = counts.get(value) || 0
    return { value, label, count, share: props.rows.length ? (count / props.rows.length) * 100 : 0 }
  })
})
</script>

<template>
  <section class="alarm-summary" aria-labelledby="alarm-summary-title">
    <h3 id="alarm-summary-title">
      {{ t(history ? 'alarmCenter.eventSummary' : 'alarmCenter.severitySummary') }}
      <strong>{{ rows.length }}</strong>
    </h3>
    <component
      :is="history ? 'div' : 'button'"
      v-for="bar in bars"
      :key="bar.value"
      :type="history ? undefined : 'button'"
      class="level"
      :class="bar.value"
      :aria-pressed="history ? undefined : selected === bar.value"
      @click="!history && (selected = selected === bar.value ? '' : bar.value)"
    >
      <span class="caption">
        <b>{{ bar.label }}</b>
        <strong>{{ bar.count }}</strong>
        <span>{{ rows.length ? Math.round(bar.share * 10) / 10 + '%' : '—' }}</span>
      </span>
      <span class="track" aria-hidden="true"><span :style="{ width: bar.share + '%' }"></span></span>
    </component>
  </section>
</template>

<style scoped>
.alarm-summary {
  display: grid;
  grid-template-columns: auto repeat(3, minmax(0, 1fr));
  align-items: center;
  gap: clamp(6px, 1.5vw, 24px);
  padding: 8px 16px;
  border-bottom: 1px solid var(--border);
  font-variant-numeric: tabular-nums;
  flex: none;
}
h3,
.caption {
  display: flex;
  align-items: baseline;
  gap: 8px;
  font-size: 13px;
  margin: 0;
}
h3 strong {
  font-size: 19px;
}
.level {
  padding: 5px 8px;
  border-radius: 7px;
  color: var(--text);
  text-align: left;
  min-width: 0;
}
button:hover,
button[aria-pressed='true'] {
  background: var(--surface-3);
}
button[aria-pressed='true'] {
  outline: 1px solid var(--tone);
}
.critical {
  --tone: #dc2626;
}
.alarm {
  --tone: #f97316;
}
.warning {
  --tone: #eab308;
}
.caption strong {
  margin-left: auto;
}
.caption span {
  font-size: 12px;
  color: var(--text-3);
}
.track,
.track span {
  display: block;
  height: 6px;
  border-radius: 4px;
}
.track {
  background: var(--border);
  margin-top: 5px;
}
.track span {
  background: var(--tone);
}
@media (max-width: 1050px) {
  .alarm-summary {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 3px;
    padding: 6px 8px;
  }
  h3 {
    grid-column: 1/-1;
  }
  .caption {
    flex-wrap: wrap;
    gap: 2px 5px;
    font-size: 12px;
  }
  .caption b {
    width: 100%;
  }
  .caption strong {
    margin-left: 0;
  }
  .level {
    padding: 4px;
  }
}
</style>
