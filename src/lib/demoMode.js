import { ref } from 'vue'
import { APP_ID } from './env.js'
const KM = `${APP_ID}:demo`
const qM = ref(
  (() => {
    try {
      return localStorage.getItem(KM) === '1'
    } catch {
      return false
    }
  })(),
)
const JM = () => document.documentElement.classList.toggle('demo', qM.value)
JM()
export { JM, KM, qM }
