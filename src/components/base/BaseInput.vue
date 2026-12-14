<script setup>
import { ref, useId } from 'vue'
import { IconAlarm } from '../icons.js'
import { useFieldValidation } from '../../composables/useFieldValidation.js'
const props = defineProps({
  label: {},
  type: {
    default: 'text',
  },
  placeholder: {},
  hint: {},
  required: {
    type: Boolean,
  },
  disabled: {
    type: Boolean,
  },
  error: {},
  maxlength: {},
  autocomplete: {},
  step: {},
  min: {},
  max: {},
  inputmode: {},
  touch: {
    type: Boolean,
  },
  inline: {
    type: Boolean,
  },
})
const model = defineModel({
  required: true,
})
const control = ref(null)
const { error, onInvalid, onInput } = useFieldValidation(
  () => props.error,
  () => control.value,
)
const c = useId()
</script>

<template>
  <label :class="inline ? 'flex flex-wrap items-center gap-x-2 gap-y-1' : 'flex flex-col gap-1.5'">
    <span v-if="label" class="text-sm font-medium whitespace-nowrap text-slate-700 dark:text-slate-300">
      {{ label }} <span v-if="required" class="text-red-500" aria-hidden="true">*</span>
    </span>
    <input
      v-model="model"
      ref="control"
      :type="type"
      :placeholder="placeholder"
      :required="required"
      :disabled="disabled"
      :maxlength="maxlength"
      :autocomplete="autocomplete"
      :step="step"
      :min="min"
      :max="max"
      :inputmode="inputmode"
      :aria-invalid="error ? true : undefined"
      :aria-describedby="error ? c : undefined"
      class="w-full rounded-lg border bg-white px-3 py-1.5 text-sm min-h-9 max-sm:min-h-11 max-sm:text-base outline-none transition placeholder:text-slate-400 focus:ring-4 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400 dark:bg-slate-800 dark:disabled:bg-slate-800/50"
      :class="[error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/15 dark:border-red-500' : 'border-slate-200 focus:border-brand-500 focus:ring-brand-500/10 dark:border-slate-700', touch ? 'sm:min-h-10' : '']"
      @invalid="onInvalid"
      @input="onInput"
    >
    <span
      v-if="error"
      :id="c"
      class="flex items-center gap-1 text-xs text-red-600 dark:text-red-400"
      :class="inline ? 'basis-full' : ''"
    >
      <IconAlarm class="size-3.5 shrink-0" aria-hidden="true" /> {{ error }}</span>
    <span v-else-if="hint" class="text-xs text-slate-400" :class="inline ? 'basis-full' : ''">{{ hint }}</span>
  </label>
</template>
