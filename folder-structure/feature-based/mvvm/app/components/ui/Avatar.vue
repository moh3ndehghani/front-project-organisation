<script setup lang="ts">
import ShadcnAvatar from "./ShadcnAvatar.vue"
import { AvatarFallback } from 'reka-ui'
defineProps<{ initials: string }>()
</script>

<template>
  <ShadcnAvatar aria-hidden="true" class="inline-flex size-12 shrink-0 overflow-hidden rounded-full bg-accent text-accent-foreground">
    <AvatarFallback class="flex size-full items-center justify-center text-sm font-bold">{{ initials }}</AvatarFallback>
  </ShadcnAvatar>
</template>
