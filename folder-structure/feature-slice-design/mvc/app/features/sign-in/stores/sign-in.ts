import { defineStore } from 'pinia'
import type { Credentials } from '~/entities/session/model/auth.model'
import { signIn } from '~/entities/session/api/auth-api'
import { useSession } from '~/entities/session/stores/session'

export const useSignInStore = defineStore('sign-in', () => {
  const session = useSession()
  const busy = ref(false)

  async function authenticate(credentials: Credentials) {
    if (busy.value) throw new Error('Sign-in already in progress.')
    busy.value = true
    try {
      await signIn(credentials)
      if (!await session.load()) throw new Error('The session could not be loaded.')
    } finally {
      busy.value = false
    }
  }

  return { busy, authenticate }
})
