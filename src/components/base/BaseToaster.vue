<script setup>
import { IconCheckCircle, IconInfo, IconWarn } from '../icons.js'
import { useToast } from '../../composables/useToast.js'
const { toasts, dismiss } = useToast()
const r = {
  success: 't-ok',
  error: 't-bad',
  info: 't-info',
}
</script>

<template>
  <Teleport to="body">
    <div class="toast-host" aria-live="polite">
      <div
        v-for="e in toasts"
        :key="e.id"
        class="toast"
        :class="r[e.kind]"
        :role="e.kind === 'error' ? 'alert' : 'status'"
        @click="dismiss(e.id)"
      >
        <span class="t-ic">
          <IconCheckCircle v-if="e.kind === 'success'" class="ic ic-sm" aria-hidden="true" />
          <IconWarn v-else-if="e.kind === 'error'" class="ic ic-sm" aria-hidden="true" />
          <IconInfo v-else class="ic ic-sm" aria-hidden="true" />
        </span>
        <span class="t-m">{{ e.message }}</span>
        <i class="t-p" :style="{ animationDuration: `${e.ms}ms` }"></i>
      </div>
    </div>
  </Teleport>
</template>
