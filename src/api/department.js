import { createLazyApi } from './error.js'
const departmentApi = createLazyApi(() =>
  import('../mock/mockDb.js').then((e) => e.c).then((e) => e.mockDepartmentApi),
)
export { departmentApi }
