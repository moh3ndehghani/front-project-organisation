import { defineStore } from 'pinia'
import type { UserInfo } from '~/entities/session/model/auth.model'
import { fetchUserInfo } from '~/entities/session/api/auth-api'
import { httpStatus } from '~/shared/lib/http-error'

export const useSession = defineStore('session', () => {
  const user = ref<UserInfo | null>(null)
  const checked = ref(false)

  async function load(request: typeof $fetch = $fetch) {
    try {
      user.value = await fetchUserInfo(request)
    } catch (error) {
      if (httpStatus(error) !== 401) throw error
      user.value = null
    }
    checked.value = true
    return user.value
  }

  function clear() {
    user.value = null
    checked.value = true
  }

  return { user, checked, load, clear }
})
