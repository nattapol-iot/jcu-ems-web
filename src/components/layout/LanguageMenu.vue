<script setup>
import { IconGlobe } from '../icons.js'
import { useI18n } from '../../composables/useI18n.js'
import { LOCALES } from '../../i18n/index.js'
const { t, locale, setLocale } = useI18n()
function i(e) {
  setLocale(e.target.value)
}
</script>

<template>
  <label class="tb-group">
    <IconGlobe class="size-3.5 text-(--text-3)" aria-hidden="true" />
    <span class="sr-only">{{ t('language.label') }}</span>
    <select class="select select-sm h-8! text-xs!" :value="locale" :aria-label="t('language.label')" @change="i">
      <option v-for="e in LOCALES" :key="e.code" :value="e.code">{{ e.code.toUpperCase() }}</option>
    </select>
  </label>
</template>
