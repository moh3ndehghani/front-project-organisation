<script setup lang="ts">
import type { Credentials } from '~/models/auth/auth.model'
import LoginView from '~/views/auth/LoginView.vue'
import { useSession } from '~/stores/session'
import { signIn } from '~/services/auth-api'
import { errorMessage } from '~/shared/lib/http-error'

const route = useRoute()
const session = useSession()
const busy = ref(false)
const error = ref('')

async function submit(credentials: Credentials) {
  if (busy.value) return
  busy.value = true
  error.value = ''
  try {
    await signIn(credentials)
    if (!await session.load()) throw new Error('The session could not be loaded.')
    const redirect = route.query.redirect
    const target = typeof redirect === 'string' && /^\/students(?:\/[^/?#]+)?(?:[?#].*)?$/.test(redirect)
      ? redirect
      : '/students'
    await navigateTo(target)
  } catch (cause) {
    error.value = errorMessage(cause, 'Sign in failed. Try again.')
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <LoginView :busy="busy" :error="error" @submit="submit" />
</template>
