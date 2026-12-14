import { createLazyApi } from './error.js'
const positionApi = createLazyApi(() =>
  import('../mock/mockDb.js').then((e) => e.n).then((e) => e.mockPositionApi),
)
export { positionApi }
