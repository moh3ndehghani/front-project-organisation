export default defineEventHandler((event) => {
  endSession(event)
  return { signedOut: true }
})
