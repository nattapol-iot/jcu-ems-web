<script setup>
const props = defineProps({
  label: {},
  disabled: {
    type: Boolean,
  },
})
const model = defineModel({
  type: Boolean,
  required: true,
})
</script>

<template>
  <label
    class="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700 max-sm:min-h-11 max-sm:gap-3 max-sm:text-base dark:text-slate-300"
  >
    <input
      v-model="model"
      type="checkbox"
      :disabled="disabled"
      class="size-4 rounded border-slate-300 accent-brand-600 disabled:cursor-not-allowed max-sm:size-5"
    >
    <span v-if="label">{{ label }}</span>
  </label>
</template>
