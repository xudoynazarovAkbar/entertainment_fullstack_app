import jwt from 'jsonwebtoken'
import type { H3Event } from 'h3'

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-development-jwt-key-change-in-production'

export interface UserSession {
  userId: number
  email: string
  name?: string | null
}

export function signToken(user: UserSession): string {
  return jwt.sign(user, JWT_SECRET, { expiresIn: '7d' })
}

export function verifyToken(token: string): UserSession | null {
  try {
    return jwt.verify(token, JWT_SECRET) as UserSession
  } catch {
    return null
  }
}

export function getUserFromEvent(event: H3Event): UserSession | null {
  const token = getCookie(event, 'auth_token')
  if (!token) return null
  return verifyToken(token)
}
