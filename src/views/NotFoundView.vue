<script>
var p = {
  class: 'mx-auto grid size-14 place-items-center rounded-2xl bg-slate-200 text-slate-500 dark:bg-slate-800',
}
</script>

<script setup>
import { IconSearch } from '../components/icons.js'
import { useI18n } from '../composables/useI18n.js'
const { t } = useI18n()
</script>

<template>
  <section class="mx-auto max-w-md py-16 text-center">
    <span
      class="mx-auto grid size-14 place-items-center rounded-2xl bg-slate-200 text-slate-500 dark:bg-slate-800"
    >
      <IconSearch class="size-7" aria-hidden="true" />
    </span>
    <h1 class="mt-5 text-2xl font-semibold tracking-tight">{{ t('notFound.title') }}</h1>
    <p class="mt-2 text-sm text-slate-500">{{ t('notFound.body') }}</p>
    <RouterLink
      to="/"
      class="mt-6 inline-flex rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white shadow-sm shadow-brand-600/25 hover:bg-brand-700"
    >
      {{ t('notFound.back') }}</RouterLink>
  </section>
</template>
