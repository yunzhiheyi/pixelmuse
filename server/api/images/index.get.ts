import { desc, eq } from 'drizzle-orm'
import { db } from '../../database'
import { images } from '../../database/schema'
import { requireAuth } from '../../utils/auth'

export default defineEventHandler((event) => {
  const user = requireAuth(event)

  const query = getQuery<{ page?: string; limit?: string }>(event)
  const page = Math.max(1, parseInt(query.page || '1'))
  const limit = Math.min(50, Math.max(1, parseInt(query.limit || '20')))
  const offset = (page - 1) * limit

  const rows = db
    .select()
    .from(images)
    .where(eq(images.userId, user.userId))
    .orderBy(desc(images.createdAt))
    .limit(limit)
    .offset(offset)
    .all()

  const total = db
    .select({ count: images.id })
    .from(images)
    .where(eq(images.userId, user.userId))
    .all().length

  return { images: rows, total, page, limit }
})
