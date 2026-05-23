import { ensureDatabase } from '../utils/db-init'

export default defineNitroPlugin(() => {
  ensureDatabase()
})
