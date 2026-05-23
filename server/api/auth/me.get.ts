import { eq } from 'drizzle-orm'
import { db } from '../../database'
import { users } from '../../database/schema'
import { getUserFromEvent } from '../../utils/auth'

export default defineEventHandler((event) => {
  const payload = getUserFromEvent(event)
  if (!payload) {
    throw createError({ statusCode: 401, statusMessage: '未登录' })
  }

  const user = db.select({
    id: users.id,
    email: users.email,
    name: users.name,
    role: users.role,
    credits: users.credits,
    trialExpiresAt: users.trialExpiresAt,
    createdAt: users.createdAt,
  })
    .from(users)
    .where(eq(users.id, payload.userId))
    .get()

  if (!user) {
    throw createError({ statusCode: 401, statusMessage: '用户不存在' })
  }

  return {
    ...user,
    trialExpiresAt: user.trialExpiresAt?.getTime() || null,
  }
})
