<script>
var Le = 10 << 20,
  J = 'rounded-xl border border-slate-100 bg-white p-6 max-sm:p-4 dark:border-white/[0.06] dark:bg-slate-900'
</script>

<script setup>
import { computed, reactive, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { errorMessage } from '../api/error.js'
import BaseAlert from '../components/base/BaseAlert.vue'
import BaseButton from '../components/base/BaseButton.vue'
import BaseInput from '../components/base/BaseInput.vue'
import BaseModal from '../components/base/BaseModal.vue'
import { IconImage, IconPencil, IconTrash } from '../components/icons.js'
import { useConfirm } from '../composables/useConfirm.js'
import { useFormError } from '../composables/useFormError.js'
import { useI18n } from '../composables/useI18n.js'
import { useToast } from '../composables/useToast.js'
import { withBase } from '../lib/env.js'
import { loadImageResized } from '../lib/signature.js'
import { Y as O, useSessionStore } from '../stores/session.js'
import BaseAvatar from './profile/BaseAvatar.vue'
import BaseAvatarCropper from './profile/BaseAvatarCropper.vue'
import BaseSignaturePad from './profile/BaseSignaturePad.vue'
const o = useSessionStore()
const { user } = storeToRefs(o)
const { t } = useI18n()
const { confirm } = useConfirm()
const _ = useToast()
const y = ['image/jpeg', 'image/png', 'image/webp']
const fileInput = ref(null)
const R = ref(null)
const z = ref(false)
const B = ref(false)
const V = ref(null)
function ie(e) {
  const t_ = e.target
  const n = t_.files?.[0]
  t_.value = ''
  V.value = null
  if (n)
    !y.includes(n.type) || n.size > Le
      ? (V.value = t('profile.invalidFile'))
      : ((R.value = n), (z.value = true))
}
async function ae(e) {
  B.value = true
  V.value = null
  try {
    await o.uploadAvatar(e)
    z.value = false
  } catch (e) {
    V.value = errorMessage(e)
  } finally {
    B.value = false
  }
}
async function H() {
  if (await confirm(t('profile.removeAvatarConfirm'))) {
    B.value = true
    V.value = null
    try {
      await o.removeAvatar()
    } catch (e) {
      V.value = errorMessage(e)
    } finally {
      B.value = false
    }
  }
}
const U = ref(false)
const W = ref(null)
const G = ref(false)
const K = ref(null)
const q = computed(() => (user.value?.signatureUrl ? withBase(user.value.signatureUrl) : null))
function se() {
  W.value = null
  K.value = null
  U.value = true
}
async function ce() {
  if (!W.value) K.value = t('profile.signatureEmpty')
  else {
    G.value = true
    K.value = null
    try {
      await o.uploadSignature(await loadImageResized(W.value))
      U.value = false
      _.success(t('common.saved'))
    } catch (e) {
      K.value = errorMessage(e)
    } finally {
      G.value = false
    }
  }
}
async function le() {
  if (await confirm(t('profile.removeSignatureConfirm'))) {
    G.value = true
    K.value = null
    try {
      await o.removeSignature()
    } catch (e) {
      K.value = errorMessage(e)
    } finally {
      G.value = false
    }
  }
}
const Y = reactive({
  firstName: '',
  lastName: '',
  nickName: '',
})
const X = ref(false)
const { message, fieldErrors, retryable, set, clear } = useFormError()
watch(
  user,
  (e) => {
    Y.firstName = e?.firstName ?? ''
    Y.lastName = e?.lastName ?? ''
    Y.nickName = e?.nickName ?? ''
  },
  {
    immediate: true,
  },
)
async function He() {
  X.value = true
  clear()
  try {
    await o.updateProfile({
      ...Y,
    })
    _.success(t('common.saved'))
  } catch (e) {
    set(e)
  } finally {
    X.value = false
  }
}
const Q = reactive({
  current: '',
  next: '',
  confirm: '',
})
const $ = ref(false)
const Ue = ref(false)
const { message: We, fieldErrors: Ge, retryable: Ke, set: qe, clear: Je } = useFormError()
const Ye = computed(() => (Ue.value ? t('profile.passwordMismatch') : We.value))
async function Xe() {
  if ((Je(), (Ue.value = Q.next !== Q.confirm), !Ue.value)) {
    $.value = true
    try {
      await O.changePassword({
        currentPassword: Q.current,
        newPassword: Q.next,
      })
      Q.current = Q.next = Q.confirm = ''
      _.success(t('users.passwordChanged'))
    } catch (e) {
      qe(e)
    } finally {
      $.value = false
    }
  }
}
</script>

<template>
  <section v-if="user" class="mx-auto max-w-3xl space-y-5">
    <div>
      <h1 class="text-2xl font-semibold tracking-tight max-sm:text-xl">{{ t('profile.title') }}</h1>
      <p class="mt-1 text-sm text-slate-500 max-sm:hidden">{{ t('profile.subtitle') }}</p>
    </div>
    <div :class="[J, 'flex flex-col items-center gap-4 text-center sm:flex-row sm:gap-6 sm:text-left']">
      <BaseAvatar :url="user.avatarUrl" :name="user.name" size="lg" />
      <div class="w-full min-w-0 flex-1 space-y-1">
        <p class="truncate text-lg font-semibold">
          {{ user.name }}<span v-if="user.nickName" class="font-normal text-slate-400"> ({{ user.nickName }})</span>
        </p>
        <p class="text-sm text-slate-500">
          {{ user.username }}<span v-if="user.empId"> · {{ user.empId }}</span>
        </p>
        <p class="text-sm text-slate-500">{{ [user.positionName, user.deptName].filter(Boolean).join(' · ') }}</p>
        <div class="flex flex-wrap justify-center gap-2 pt-3 sm:justify-start">
          <input ref="fileInput" type="file" :accept="y.join(',')" class="hidden" @change="ie">
          <BaseButton size="sm" variant="secondary" :icon="IconImage" :disabled="B" @click="fileInput?.click()">
            {{ user.avatarUrl ? t('profile.changeAvatar') : t('profile.uploadAvatar') }}</BaseButton>
          <BaseButton v-if="user.avatarUrl" size="sm" variant="ghost" :icon="IconTrash" :disabled="B" @click="H">{{ t('profile.removeAvatar') }}</BaseButton>
        </div>
        <p class="text-xs text-slate-400">{{ t('profile.avatarHint') }}</p>
        <BaseAlert :message="V" />
      </div>
    </div>
    <div :class="[J, 'space-y-4']">
      <div>
        <h2 class="text-base font-semibold">{{ t('profile.signatureTitle') }}</h2>
        <p class="mt-1 text-sm text-slate-500">{{ t('profile.signatureHint') }}</p>
      </div>
      <div
        class="grid h-32 place-items-center rounded-xl border border-dashed border-slate-300 bg-white px-4 dark:border-slate-600"
      >
        <img v-if="q" :src="q" :alt="t('profile.signatureTitle')" class="max-h-28 max-w-full object-contain">
        <span v-else class="text-sm text-slate-400">{{ t('profile.noSignature') }}</span>
      </div>
      <div class="flex flex-wrap gap-2">
        <BaseButton size="sm" variant="secondary" :icon="IconPencil" :disabled="G" @click="se">
          {{ user.signatureUrl ? t('profile.changeSignature') : t('profile.addSignature') }}</BaseButton>
        <BaseButton v-if="user.signatureUrl" size="sm" variant="ghost" :icon="IconTrash" :disabled="G" @click="le">{{ t('profile.removeSignature') }}</BaseButton>
      </div>
      <template v-if="U"></template>
      <BaseAlert v-else :message="K" />
    </div>
    <form :class="[J, 'space-y-4']" @submit.prevent="He">
      <h2 class="text-base font-semibold">{{ t('profile.infoTitle') }}</h2>
      <div class="grid gap-4 sm:grid-cols-2">
        <BaseInput
          :error="fieldErrors.firstName"
          :label="t('users.firstName')"
          :maxlength="100"
          v-model="Y.firstName"
        />
        <BaseInput :error="fieldErrors.lastName" :label="t('users.lastName')" :maxlength="100" v-model="Y.lastName" />
        <BaseInput :error="fieldErrors.nickName" :label="t('users.nickName')" :maxlength="50" v-model="Y.nickName" />
      </div>
      <BaseAlert :message="message" :retryable="retryable" :busy="X" @retry="He" />
      <div class="flex items-center gap-3">
        <BaseButton type="submit" class="ml-auto max-sm:w-full" :loading="X">{{ X ? t('common.saving') : t('common.save') }}</BaseButton>
      </div>
    </form>
    <form :class="[J, 'space-y-4']" @submit.prevent="Xe">
      <h2 class="text-base font-semibold">{{ t('profile.passwordTitle') }}</h2>
      <div class="grid gap-4 sm:grid-cols-2">
        <BaseInput
          :error="Ge.currentPassword"
          class="sm:col-span-2"
          :label="t('profile.currentPassword')"
          type="password"
          autocomplete="current-password"
          required
          v-model="Q.current"
        />
        <BaseInput
          :error="Ge.newPassword"
          :label="t('users.newPassword')"
          :hint="t('users.passwordHint')"
          type="password"
          autocomplete="new-password"
          required
          v-model="Q.next"
        />
        <BaseInput
          :label="t('profile.confirmPassword')"
          type="password"
          autocomplete="new-password"
          required
          v-model="Q.confirm"
        />
      </div>
      <BaseAlert :message="Ye" :retryable="Ke" :busy="$" @retry="Xe" />
      <div class="flex items-center gap-3">
        <BaseButton type="submit" class="ml-auto max-sm:w-full" :loading="$">{{ t('users.resetPassword') }}</BaseButton>
      </div>
    </form>
    <BaseAvatarCropper :file="R" :busy="B" @crop="ae" v-model="z" />
    <BaseModal :title="t('profile.signatureTitle')" :busy="G" v-model="U">
      <template #footer>
        <BaseButton variant="ghost" :disabled="G" @click="U = false">{{ t('common.cancel') }}</BaseButton>
        <BaseButton :loading="G" @click="ce">{{ G ? t('common.saving') : t('common.save') }}</BaseButton>
      </template>
      <template #default>
        <div class="space-y-3">
          <BaseAlert :message="K" />
          <BaseSignaturePad :label="user.name" v-model="W" />
          <p class="text-sm text-slate-500 dark:text-slate-400">{{ t('profile.signatureDrawHint') }}</p>
        </div>
      </template>
    </BaseModal>
  </section>
</template>
