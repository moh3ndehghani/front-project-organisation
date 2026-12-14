<script setup lang="ts">
import { GraduationCap, LogOut } from '@lucide/vue'
import Avatar from '~/shared/components/Avatar.vue'
import Button from '~/shared/components/Button.vue'
import type { UserInfo } from '~/entities/session/model/auth.model'

defineProps<{ user: UserInfo | null; initials: string; signingOut: boolean; error: string }>()
const emit = defineEmits<{ signOut: [] }>()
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
          <div v-if="user" class="flex items-center gap-2">
            <Avatar :initials="initials" class="size-8" />
            <div class="hidden text-right sm:block">
              <p class="text-sm leading-tight font-bold">{{ user.name }}</p>
              <p class="text-xs text-muted-foreground">{{ user.role }}</p>
            </div>
          </div>
          <Button type="button" variant="ghost" size="icon" aria-label="Sign out" :disabled="signingOut" @click="emit('signOut')">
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
