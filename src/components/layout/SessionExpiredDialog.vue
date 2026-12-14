<script setup>
import { ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import BaseAlert from '../base/BaseAlert.vue'
import BaseButton from '../base/BaseButton.vue'
import BaseInput from '../base/BaseInput.vue'
import BaseModal from '../base/BaseModal.vue'
import { IconClock } from '../icons.js'
import { useFormError } from '../../composables/useFormError.js'
import { useI18n } from '../../composables/useI18n.js'
import { useSessionExpiry } from '../../composables/useSessionExpiry.js'
import { useSessionStore } from '../../stores/session.js'
const { open, resume, giveUp } = useSessionExpiry()
const i = useSessionStore()
const { user } = storeToRefs(i)
const { t } = useI18n()
const c = ref('')
const l = ref('')
const u = ref(false)
const { message, fieldErrors, retryable, set, clear } = useFormError()
watch(open, (e) => {
  if (e) {
    c.value = user.value?.username ?? ''
    l.value = ''
    clear()
  }
})
async function g() {
  u.value = true
  clear()
  try {
    await i.renew({
      username: c.value,
      password: l.value,
    })
    resume()
  } catch (e) {
    set(e)
  } finally {
    u.value = false
  }
}
</script>

<template>
  <BaseModal :title="t('sessionExpired.title')" :busy="u" on-top mobile="sheet" @close="giveUp" v-model="open">
    <template #footer>
      <BaseButton variant="ghost" class="mr-auto" :disabled="u" @click="giveUp">{{ t('sessionExpired.otherAccount') }}</BaseButton>
      <BaseButton type="submit" form="session-expired-form" :loading="u">{{ u ? t('login.submitting') : t('login.submit') }}</BaseButton>
    </template>
    <template #default>
      <form id="session-expired-form" class="space-y-4" @submit.prevent="g">
        <div
          class="flex items-start gap-3 rounded-lg bg-slate-50 px-3.5 py-3 text-sm text-slate-600 dark:bg-slate-800/60 dark:text-slate-300"
        >
          <IconClock class="mt-0.5 size-4 shrink-0 text-slate-400" aria-hidden="true" />
          <p>{{ t('sessionExpired.message') }}</p>
        </div>
        <BaseAlert :message="message" :retryable="retryable" :busy="u" :keeps-input="false" @retry="g" />
        <BaseInput :model-value="c" :label="t('login.username')" disabled />
        <BaseInput
          :label="t('login.password')"
          type="password"
          autocomplete="current-password"
          :error="fieldErrors.password"
          required
          v-model="l"
        />
      </form>
    </template>
  </BaseModal>
</template>
