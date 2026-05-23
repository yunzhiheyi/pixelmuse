import bcrypt from 'bcryptjs'
import { eq } from 'drizzle-orm'
import { db } from '../../database'
import { users } from '../../database/schema'
import { signToken } from '../../utils/auth'

export default defineEventHandler(async (event) => {
  const body = await readBody<{ email: string; password: string }>(event)

  if (!body.email || !body.password) {
    throw createError({ statusCode: 400, statusMessage: '请填写邮箱和密码' })
  }

  const user = db.select()
    .from(users)
    .where(eq(users.email, body.email))
    .get()

  if (!user) {
    throw createError({ statusCode: 401, statusMessage: '邮箱或密码错误' })
  }

  const valid = await bcrypt.compare(body.password, user.password)
  if (!valid) {
    throw createError({ statusCode: 401, statusMessage: '邮箱或密码错误' })
  }

  const token = signToken({ userId: user.id, email: user.email })

  setCookie(event, 'auth_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  })

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    credits: user.credits,
    trialExpiresAt: user.trialExpiresAt?.getTime() || null,
  }
})
