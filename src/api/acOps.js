import { createLazyApi } from './error.js'
const acOpsApi = createLazyApi(() => import('../mock/acOpsMockApi.js').then((e) => e.mockAcOpsApi))
export { acOpsApi }
