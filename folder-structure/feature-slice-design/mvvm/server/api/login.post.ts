import seed from '../mock/db.json'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  if (typeof body?.email !== 'string'
      || body.email.trim().toLowerCase() !== seed.account.email
      || body.password !== seed.account.password) {
    throw createError({ statusCode: 401, statusMessage: 'The email or password is incorrect.' })
  }
  startSession(event)
  return { signedIn: true }
})
