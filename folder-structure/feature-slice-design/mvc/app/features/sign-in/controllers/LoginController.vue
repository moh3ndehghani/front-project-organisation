<script setup lang="ts">
import type { Credentials } from '~/entities/session/model/auth.model'
import LoginView from '~/features/sign-in/ui/LoginView.vue'
import { useSignInStore } from '~/features/sign-in/stores/sign-in'
import { errorMessage } from '~/shared/lib/http-error'

const route = useRoute()
const signIn = useSignInStore()
const error = ref('')

async function submit(credentials: Credentials) {
  if (signIn.busy) return
  error.value = ''
  try {
    await signIn.authenticate(credentials)
    const redirect = route.query.redirect
    const target = typeof redirect === 'string' && /^\/students(?:\/[^/?#]+)?(?:[?#].*)?$/.test(redirect)
      ? redirect
      : '/students'
    await navigateTo(target)
  } catch (cause) {
    error.value = errorMessage(cause, 'Sign in failed. Try again.')
  }
}
</script>

<template>
  <LoginView :busy="signIn.busy" :error="error" @submit="submit" />
</template>
