<script setup lang="ts">
import SharedText from '~/shared/components/text.vue'
import { ArrowRight } from '@lucide/vue'
import Button from '~/shared/components/Button.vue'
import Card from '~/shared/components/Card.vue'
import Input from '~/shared/components/Input.vue'
import Label from '~/shared/components/Label.vue'


import type { Credentials } from '~/entities/session/model/auth.model'

defineProps<{ busy: boolean; error: string }>()
const emit = defineEmits<{ submit: [credentials: Credentials] }>()
const email = ref('')
const password = ref('')
</script>

<template>
  <Card class="p-6 sm:p-8">
    <h1 class="text-2xl font-bold tracking-tight">Sign in</h1>
    <form class="mt-6 grid gap-4" @submit.prevent="emit('submit', { email, password })">
      <div class="grid gap-1.5">
        <Label for="login-email">Email</Label>
        <Input id="login-email" v-model="email" type="email" autocomplete="username" required />
      </div>
      <div class="grid gap-1.5">
        <Label for="login-password">Password</Label>
        <Input id="login-password" v-model="password" type="password" autocomplete="current-password" required />
      </div>
      <SharedText v-if="error" role="alert" tone="error">{{ error }}</SharedText>
      <Button type="submit" class="mt-1 w-full" :disabled="busy">
        {{ busy ? 'Signing in…' : 'Sign in' }} <ArrowRight aria-hidden="true" />
      </Button>
    </form>
    <div class="mt-5 grid gap-1 rounded-lg bg-muted p-3 text-xs text-muted-foreground">
      <p class="font-semibold text-foreground">Demo account</p>
      <p>demo@example.com</p>
      <p>demo-students</p>
    </div>
  </Card>
</template>
