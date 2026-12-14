<script>
var w = {
    class: 'grid size-10 place-items-center rounded-xl bg-white shadow-sm',
  },
  V =
    'w-full rounded-lg border bg-white py-2.5 text-sm outline-none transition placeholder:text-slate-400 focus:ring-4 max-sm:text-base dark:bg-slate-900',
  H = 'flex items-center gap-1 text-xs text-red-600 dark:text-red-400'
</script>

<script setup>
import { computed, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BaseAlert from '../components/base/BaseAlert.vue'
import { IconAlarm, IconEye, IconEyeOff, IconLoader } from '../components/icons.js'
import LanguageMenu from '../components/layout/LanguageMenu.vue'
import ThemeToggle from '../components/layout/ThemeToggle.vue'
import { useFieldValidation } from '../composables/useFieldValidation.js'
import { useFormError } from '../composables/useFormError.js'
import { useI18n } from '../composables/useI18n.js'
import { APP_NAME, COMPANY_NAME, withBase } from '../lib/env.js'
import { useSessionStore } from '../stores/session.js'
const U = useSessionStore()
const xe = useRoute()
const Se = useRouter()
const { t } = useI18n()
const G = reactive({
  username: '',
  password: '',
})
const K = ref(false)
const q = ref(false)
const { message, retryable, set, clear } = useFormError()
const J = computed(() => (K.value ? t('login.hidePassword') : t('login.showPassword')))
const Y = useFieldValidation()
const X = useFieldValidation()
const Z = (e) =>
  e
    ? 'border-red-500 focus:border-red-500 focus:ring-red-500/15 dark:border-red-500'
    : 'border-slate-200 focus:border-brand-500 focus:ring-brand-500/10 dark:border-slate-700'
const Q = (e) => typeof e == 'string' && e.startsWith('/') && !e.startsWith('//')
function De() {
  const e = xe.query.redirect
  if (Q(e)) return e
  const t_ = U.user?.homePage
  return Q(t_) ? t_ : '/'
}
async function $() {
  q.value = true
  clear()
  try {
    await U.login({
      ...G,
    })
    await Se.replace(De())
  } catch (e) {
    set(e)
  } finally {
    q.value = false
  }
}
</script>

<template>
  <div class="grid min-h-screen lg:grid-cols-2">
    <div class="relative hidden flex-col overflow-hidden bg-brand-700 p-12 text-white lg:flex">
      <div
        class="pointer-events-none absolute -right-32 -top-24 size-[28rem] rounded-full border border-white/10"
        aria-hidden="true"
      ></div>
      <div
        class="pointer-events-none absolute -bottom-40 -left-24 size-[32rem] rounded-full border border-white/10"
        aria-hidden="true"
      ></div>
      <div class="pointer-events-none absolute -right-10 top-32 size-64 rounded-full bg-white/5" aria-hidden="true"></div>
      <div class="relative flex items-center gap-3">
        <span class="grid size-10 place-items-center rounded-xl bg-white shadow-sm">
          <img :src="withBase('/favicon.ico')" :alt="APP_NAME" class="size-7 object-contain">
        </span>
        <span class="text-lg font-semibold tracking-tight">{{ APP_NAME }}</span>
      </div>
      <div class="relative my-auto">
        <p class="text-4xl font-semibold leading-tight tracking-tight">{{ t('login.welcome', { name: APP_NAME }) }}</p>
        <p v-if="COMPANY_NAME" class="mt-3 text-base text-white/70">{{ COMPANY_NAME }}</p>
      </div>
    </div>
    <div
      class="relative flex items-center justify-center px-6 py-12 pt-[calc(4rem+env(safe-area-inset-top))] sm:bg-slate-100 sm:pt-12 lg:bg-transparent sm:dark:bg-slate-950 lg:dark:bg-transparent"
    >
      <div class="absolute right-4 top-[calc(1rem+env(safe-area-inset-top))] flex items-center gap-1 sm:top-4">
        <LanguageMenu />
        <ThemeToggle />
      </div>
      <div
        class="w-full max-w-sm sm:max-w-md sm:rounded-2xl sm:border sm:border-slate-200 sm:bg-white sm:p-8 sm:shadow-sm lg:max-w-sm lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none sm:dark:border-slate-800 sm:dark:bg-slate-900 lg:dark:bg-transparent"
      >
        <div class="mb-8 lg:hidden">
          <span
            class="grid size-12 place-items-center rounded-xl bg-white shadow-sm ring-1 ring-slate-200 dark:ring-slate-700"
          >
            <img :src="withBase('/favicon.ico')" :alt="APP_NAME" class="size-8 object-contain">
          </span>
          <p class="mt-5 text-2xl font-semibold leading-tight tracking-tight text-slate-900 dark:text-white">{{ t('login.welcome', { name: APP_NAME }) }}</p>
          <p v-if="COMPANY_NAME" class="mt-1 text-sm text-slate-500">{{ COMPANY_NAME }}</p>
        </div>
        <h1 class="text-2xl font-semibold tracking-tight text-slate-900 max-lg:text-lg dark:text-white">{{ t('login.title') }}</h1>
        <form class="mt-6 space-y-5 lg:mt-8" @submit.prevent="$">
          <div class="space-y-1.5">
            <label for="username" class="block text-sm font-medium text-slate-700 dark:text-slate-300">{{ t('login.username') }}</label>
            <input
              v-model="G.username"
              id="username"
              type="text"
              autocomplete="username"
              autofocus
              required
              :aria-invalid="Y.error.value ? true : undefined"
              :aria-describedby="Y.error.value ? 'username-error' : undefined"
              :class="[V, Z(!!Y.error.value), 'px-3.5']"
              @invalid="Y.onInvalid"
              @input="Y.onInput"
            >
            <p v-if="Y.error.value" id="username-error" :class="H">
              <IconAlarm class="size-3.5 shrink-0" aria-hidden="true" /> {{ Y.error.value }}</p>
          </div>
          <div class="space-y-1.5">
            <label for="password" class="block text-sm font-medium text-slate-700 dark:text-slate-300">{{ t('login.password') }}</label>
            <div class="relative">
              <input
                v-model="G.password"
                id="password"
                :type="K ? 'text' : 'password'"
                autocomplete="current-password"
                required
                :aria-invalid="X.error.value ? true : undefined"
                :aria-describedby="X.error.value ? 'password-error' : undefined"
                :class="[V, Z(!!X.error.value), 'pl-3.5 pr-11']"
                @invalid="X.onInvalid"
                @input="X.onInput"
              >
              <button
                type="button"
                class="absolute right-1.5 top-1/2 -translate-y-1/2 rounded-md p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800 dark:hover:text-slate-300"
                :aria-label="J"
                :title="J"
                tabindex="-1"
                @click="K = !K"
              >
                <component :is="K ? IconEyeOff : IconEye" class="size-4" aria-hidden="true" />
              </button>
            </div>
            <p v-if="X.error.value" id="password-error" :class="H">
              <IconAlarm class="size-3.5 shrink-0" aria-hidden="true" /> {{ X.error.value }}</p>
          </div>
          <BaseAlert :message="message" :retryable="retryable" :busy="q" @retry="$" />
          <button
            type="submit"
            class="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white max-sm:min-h-12 max-sm:text-base shadow-sm shadow-brand-600/25 transition-colors hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
            :disabled="q"
          >
            <IconLoader v-if="q" class="size-4 animate-spin" aria-hidden="true" /> {{ q ? t('login.submitting') : t('login.submit') }}</button>
        </form>
      </div>
    </div>
  </div>
</template>
