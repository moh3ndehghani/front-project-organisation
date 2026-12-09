import { randomUUID } from 'node:crypto'
import type { H3Event } from 'h3'
import seed from '../mock/db.json'

function cookieName() {
  return useRuntimeConfig().mockSessionCookie
}
const maxAge = 60 * 60 * 8
const sessions = new Map<string, number>()

export function startSession(event: H3Event) {
  const now = Date.now()
  for (const [id, expiry] of sessions) {
    if (expiry <= now) sessions.delete(id)
  }
  endSession(event, false)
  const id = randomUUID()
  sessions.set(id, now + maxAge * 1000)
  setCookie(event, cookieName(), id, { path: '/', httpOnly: true, sameSite: 'lax', maxAge })
}

export function endSession(event: H3Event, clearCookie = true) {
  const id = getCookie(event, cookieName())
  if (id) sessions.delete(id)
  if (clearCookie) deleteCookie(event, cookieName(), { path: '/' })
}

export function sessionUser(event: H3Event) {
  setResponseHeader(event, 'Cache-Control', 'no-store')
  const id = getCookie(event, cookieName())
  if (!id || (sessions.get(id) ?? 0) <= Date.now()) return null
  const { name, email, role } = seed.account
  return { name, email, role }
}

export function requireSession(event: H3Event) {
  const user = sessionUser(event)
  if (!user) throw createError({ statusCode: 401, statusMessage: 'Please sign in again.' })
  return user
}
