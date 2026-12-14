<script setup>
import { computed } from 'vue'
import { IconMoon, IconSun } from '../icons.js'
import { useI18n } from '../../composables/useI18n.js'
import { useTheme } from '../../composables/useTheme.js'
const { t } = useI18n()
const { theme, toggle } = useTheme()
const i = computed(() => (theme.value === 'dark' ? t('theme.toLight') : t('theme.toDark')))
</script>

<template>
  <button type="button" class="icon-btn ghost" :aria-label="i" :title="i" @click="toggle">
    <IconSun v-if="theme === 'dark'" class="ic" aria-hidden="true" />
    <IconMoon v-else class="ic" aria-hidden="true" />
  </button>
</template>
