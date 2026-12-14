<script setup>
import { useI18n } from '../../composables/useI18n.js'
defineProps({
  layout: {},
  n: {
    default: 4,
  },
  rows: {
    default: 8,
  },
  cols: {
    default: 6,
  },
  height: {
    default: 260,
  },
  bare: {
    type: Boolean,
    default: false,
  },
})
const { t } = useI18n()
const n = [38, 52, 46, 64, 72, 58, 80, 76, 68, 84, 62, 70, 56, 74, 66, 48, 40, 34, 44, 50, 36, 30, 42, 54]
const r = ['w-70', 'w-45', 'w-85', 'w-55', 'w-35', 'w-65', 'w-50', 'w-80']
</script>

<template>
  <div class="sk" role="status" aria-busy="true">
    <span class="sr-only">{{ t('table.loading') }}</span>
    <template v-if="layout === 'overview'">
      <div class="sk-b sk-hero" aria-hidden="true"></div>
      <div class="sk-row sk-r4" aria-hidden="true">
        <div v-for="e in 4" :key="e" class="card sk-kpi">
          <span class="sk-b sk-ring"></span>
          <div class="sk-col">
            <span class="sk-b w-45 h-12"></span>
            <span class="sk-b w-35 h-24"></span>
            <span class="sk-b w-55 h-10"></span>
          </div>
        </div>
      </div>
      <div class="sk-row sk-r5" aria-hidden="true">
        <div v-for="e in 5" :key="e" class="card sk-tile">
          <span class="sk-b w-50 h-12"></span>
          <span class="sk-b w-25 h-16"></span>
        </div>
      </div>
      <div class="sk-row sk-split" aria-hidden="true">
        <div class="card sk-card">
          <span class="sk-b w-35 h-14"></span>
          <div class="sk-two">
            <span class="sk-b sk-fill"></span>
            <span class="sk-b sk-fill"></span>
          </div>
        </div>
        <div class="card sk-card">
          <span class="sk-b w-45 h-14"></span>
          <span v-for="e in 7" :key="e" class="sk-b h-12" :class="r[e % r.length]"></span>
        </div>
      </div>
    </template>
    <div
      v-else-if="layout === 'kpis'"
      class="sk-row"
      :style="{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }"
      aria-hidden="true"
    >
      <div v-for="e in n" :key="e" class="card sk-kpi">
        <span class="sk-b sk-ring"></span>
        <div class="sk-col">
          <span class="sk-b w-55 h-12"></span>
          <span class="sk-b w-40 h-24"></span>
          <span class="sk-b w-65 h-10"></span>
        </div>
      </div>
    </div>
    <div
      v-else-if="layout === 'chart'"
      :class="bare ? 'sk-chart' : 'card sk-chart sk-pad'"
      :style="{ height: `${height}px` }"
      aria-hidden="true"
    >
      <div class="sk-axis">
        <span v-for="e in 5" :key="e" class="sk-b w-full h-8"></span>
      </div>
      <div class="sk-bars">
        <span v-for="(e, t) in n" :key="t" class="sk-b" :style="{ height: `${e}%` }"></span>
      </div>
    </div>
    <div v-else-if="layout === 'table'" class="sk-table" aria-hidden="true">
      <div class="sk-tr sk-th" :style="{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }">
        <span v-for="e in cols" :key="e" class="sk-b h-10" :class="r[(e + 3) % r.length]"></span>
      </div>
      <div
        v-for="t in rows"
        :key="t"
        class="sk-tr"
        :style="{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }"
      >
        <span v-for="e in cols" :key="e" class="sk-b h-12" :class="r[(t * 3 + e) % r.length]"></span>
      </div>
    </div>
    <div v-else-if="layout === 'cards'" class="sk-cards" aria-hidden="true">
      <div v-for="e in n" :key="e" class="card sk-card">
        <div class="sk-line">
          <span class="sk-b w-35 h-14"></span>
          <span class="sk-b w-25 h-14 ml-auto"></span>
        </div>
        <span class="sk-b w-55 h-10"></span>
        <div class="sk-line">
          <span class="sk-b sk-gauge"></span>
          <div class="sk-col">
            <span class="sk-b w-70 h-10"></span>
            <span class="sk-b w-50 h-16"></span>
            <span class="sk-b w-60 h-10"></span>
          </div>
        </div>
      </div>
    </div>
    <div v-else-if="layout === 'diagram'" class="card sk-pad sk-diagram" aria-hidden="true">
      <div v-for="(e, t) in [1, 1, 5, 4, 3]" :key="t" class="sk-line sk-center">
        <span v-for="t in e" :key="t" class="sk-b sk-node" :class="{ wide: e === 1 }"></span>
      </div>
    </div>
    <div
      v-else-if="layout === 'plan'"
      class="sk-planrow"
      :style="{ minHeight: `${height}px` }"
      aria-hidden="true"
    >
      <div class="card sk-card sk-plan">
        <div class="sk-line">
          <span class="sk-b w-15 h-24"></span>
          <span class="sk-b w-15 h-24"></span>
          <span class="sk-b w-15 h-24"></span>
          <span class="sk-b w-15 h-24"></span>
        </div>
        <span class="sk-b sk-fill"></span>
      </div>
      <div class="card sk-card sk-side">
        <span class="sk-b w-45 h-14"></span>
        <span v-for="e in 9" :key="e" class="sk-b h-24"></span>
      </div>
    </div>
  </div>
</template>
