<script setup lang="ts">
import { GraduationCap, LogOut } from '@lucide/vue'
import Avatar from '~/shared/components/Avatar.vue'
import Button from '~/shared/components/Button.vue'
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
  <div class="min-h-dvh">
    <header class="border-b border-border bg-card">
      <div class="content-width flex min-h-17 flex-wrap items-center justify-between gap-3 py-3">
        <NuxtLink to="/students" class="inline-flex items-center gap-2.5 rounded-lg text-sm font-bold focus-visible:outline-ring sm:text-base">
          <span class="grid size-9 place-items-center rounded-lg bg-primary text-white"><GraduationCap class="size-5" aria-hidden="true" /></span>
          Student directory
        </NuxtLink>
        <div class="flex items-center gap-2 sm:gap-4">
          <div v-if="session.user" class="flex items-center gap-2">
            <Avatar :initials="initials" class="size-8" />
            <div class="hidden text-right sm:block">
              <p class="text-sm leading-tight font-bold">{{ session.user.name }}</p>
              <p class="text-xs text-muted-foreground">{{ session.user.role }}</p>
            </div>
          </div>
          <Button type="button" variant="ghost" size="icon" aria-label="Sign out" :disabled="signingOut" @click="logout">
            <LogOut aria-hidden="true" />
          </Button>
        </div>
      </div>
    </header>
    <main class="content-width py-8 sm:py-12">
      <p v-if="error" role="alert" class="mb-4 text-sm text-destructive">{{ error }}</p>
      <slot />
    </main>
  </div>
</template>
