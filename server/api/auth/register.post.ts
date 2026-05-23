import bcrypt from 'bcryptjs'
import { eq } from 'drizzle-orm'
import { db } from '../../database'
import { users } from '../../database/schema'
import { signToken } from '../../utils/auth'

export default defineEventHandler(async (event) => {
  const body = await readBody<{ email: string; password: string; name: string; role?: string }>(event)

  if (!body.email || !body.password || !body.name) {
    throw createError({ statusCode: 400, statusMessage: '请填写所有字段' })
  }

  if (body.password.length < 6) {
    throw createError({ statusCode: 400, statusMessage: '密码至少6位' })
  }

  const existing = db.select({ id: users.id })
    .from(users)
    .where(eq(users.email, body.email))
    .get()

  if (existing) {
    throw createError({ statusCode: 409, statusMessage: '该邮箱已注册' })
  }

  const config = useRuntimeConfig()
  const creditsConfig = config.public.credits as { initial: number; trialDays: number }
  const initialCredits = creditsConfig.initial || 500
  const trialDays = creditsConfig.trialDays || 30

  const hashedPassword = await bcrypt.hash(body.password, 12)
  const trialExpiresAt = new Date(Date.now() + trialDays * 24 * 60 * 60 * 1000)

  const result = db.insert(users).values({
    email: body.email,
    password: hashedPassword,
    name: body.name,
    role: body.role || '设计师',
    credits: initialCredits,
    trialExpiresAt,
  }).returning().get()

  const token = signToken({ userId: result.id, email: result.email })

  setCookie(event, 'auth_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  })

  return {
    id: result.id,
    email: result.email,
    name: result.name,
    role: result.role,
    credits: result.credits,
    trialExpiresAt: result.trialExpiresAt?.getTime() || null,
  }
})
