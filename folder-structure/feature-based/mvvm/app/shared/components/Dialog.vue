<script setup lang="ts">
import ShadcnDialog from "./ShadcnDialog.vue"
import { DialogPortal, DialogOverlay, DialogContent, DialogTitle, DialogDescription } from 'reka-ui'
defineProps<{ title: string; description: string; busy?: boolean }>()
const open = defineModel<boolean>('open', { required: true })
</script>

<template>
  <ShadcnDialog v-model:open="open">
    <DialogPortal>
      <DialogOverlay class="fixed inset-0 z-40 bg-foreground/35" />
      <DialogContent
        class="fixed top-1/2 left-1/2 z-50 max-h-[90dvh] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-auto rounded-2xl border border-border bg-card p-6 shadow-xl"
        @escape-key-down="busy && $event.preventDefault()"
        @interact-outside="busy && $event.preventDefault()"
      >
        <DialogTitle class="text-xl font-bold tracking-tight">{{ title }}</DialogTitle>
        <DialogDescription class="mt-1 mb-5 text-sm text-muted-foreground">{{ description }}</DialogDescription>
        <slot />
      </DialogContent>
    </DialogPortal>
  </ShadcnDialog>
</template>
