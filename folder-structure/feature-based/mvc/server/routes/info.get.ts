export default defineEventHandler((event) => {
  const user = sessionUser(event)
  if (user) return user
  setResponseStatus(event, 401)
  return { statusMessage: 'Please sign in again.' }
})
