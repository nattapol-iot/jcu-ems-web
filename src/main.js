import './styles/main.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { onSessionExpired, onSessionRecover } from './api/http.js'
import App from './App.vue'
import { useSessionExpiry } from './composables/useSessionExpiry.js'
import { router } from './router/index.js'
import { useSessionStore } from './stores/session.js'
const app = createApp(App)
app.use(createPinia())
onSessionRecover(() => (useSessionStore().user ? useSessionExpiry().request() : Promise.resolve(false)))
onSessionExpired(() => {
  useSessionStore().clear()
  const e = router.currentRoute.value
  if (e.name !== 'login')
    router.push({
      name: 'login',
      query: {
        redirect: e.fullPath,
      },
    })
})
app.use(router)
app.mount('#app')
