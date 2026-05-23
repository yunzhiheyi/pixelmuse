import jwt from 'jsonwebtoken'
import type { H3Event } from 'h3'

interface JwtPayload {
  userId: number
  email: string
}

export function signToken(payload: JwtPayload): string {
  const config = useRuntimeConfig()
  return jwt.sign(payload, config.jwtSecret, { expiresIn: '7d' })
}

export function verifyToken(token: string): JwtPayload | null {
  try {
    const config = useRuntimeConfig()
    return jwt.verify(token, config.jwtSecret) as JwtPayload
  } catch {
    return null
  }
}

export function getUserFromEvent(event: H3Event): JwtPayload | null {
  const token = getCookie(event, 'auth_token')
  if (!token) return null
  return verifyToken(token)
}

export function requireAuth(event: H3Event): JwtPayload {
  const user = getUserFromEvent(event)
  if (!user) {
    throw createError({ statusCode: 401, statusMessage: '请先登录' })
  }
  return user
}
