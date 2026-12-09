<script setup lang="ts">
import MainLayoutView from '~/widgets/main-layout/ui/MainLayoutView.vue'
import { useSession } from '~/entities/session/stores/session'
import { signOut } from '~/entities/session/api/auth-api'

const session = useSession()
const signingOut = ref(false)
const error = ref('')
const initials = computed(() => session.user?.name.split(' ').map(word => word[0]).slice(0, 2).join('') ?? '')

async function logout() {
  signingOut.value = true
  error.value = ''
  try {
    await signOut()
    session.clear()
    await navigateTo('/login')
  } catch {
    error.value = 'Sign out failed. Try again.'
  } finally {
    signingOut.value = false
  }
}
</script>

<template>
  <MainLayoutView :user="session.user" :initials="initials" :signing-out="signingOut" :error="error" @sign-out="logout">
    <slot />
  </MainLayoutView>
</template>
