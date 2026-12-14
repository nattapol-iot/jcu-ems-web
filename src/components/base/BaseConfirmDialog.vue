<script setup>
import { computed } from 'vue'
import BaseButton from './BaseButton.vue'
import BaseModal from './BaseModal.vue'
import { useConfirm } from '../../composables/useConfirm.js'
import { useI18n } from '../../composables/useI18n.js'
const { pending, answer } = useConfirm()
const { t } = useI18n()
const i = computed({
  get: () => pending.value !== null,
  set: (e) => {
    if (!e) answer(false)
  },
})
</script>

<template>
  <BaseModal :title="t('common.confirmTitle')" mobile="sheet" v-model="i">
    <template #footer>
      <BaseButton variant="ghost" @click="answer(false)">{{ t('common.cancel') }}</BaseButton>
      <BaseButton variant="danger" @click="answer(true)">{{ t('common.confirm') }}</BaseButton>
    </template>
    <template #default>
      <p class="text-sm text-slate-600 dark:text-slate-300">{{ pending?.message }}</p>
    </template>
  </BaseModal>
</template>
