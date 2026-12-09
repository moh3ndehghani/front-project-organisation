import { useSession } from '~/entities/session/stores/session'

export default defineNuxtRouteMiddleware(async (to) => {
  const session = useSession()
  if (!session.checked) await session.load(useRequestFetch())

  if (to.path === '/') return navigateTo(session.user ? '/students' : '/login')
  if (to.path === '/login' && session.user) return navigateTo('/students')
  if (to.meta.requiresAuth && !session.user) {
    return navigateTo({ path: '/login', query: { redirect: to.fullPath } })
  }
})
