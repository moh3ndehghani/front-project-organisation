<script setup lang="ts">
import ShadcnAlertDialog from "./ShadcnAlertDialog.vue"
import { AlertDialogPortal, AlertDialogOverlay, AlertDialogContent, AlertDialogTitle, AlertDialogDescription } from 'reka-ui'
defineProps<{ title: string; description: string; busy?: boolean }>()
const open = defineModel<boolean>('open', { required: true })
</script>

<template>
  <ShadcnAlertDialog v-model:open="open">
    <AlertDialogPortal>
      <AlertDialogOverlay class="fixed inset-0 z-40 bg-foreground/35" />
      <AlertDialogContent
        class="fixed top-1/2 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border bg-card p-6 shadow-xl"
        @escape-key-down="busy && $event.preventDefault()"
      >
        <AlertDialogTitle class="text-xl font-bold tracking-tight">{{ title }}</AlertDialogTitle>
        <AlertDialogDescription class="mt-1 mb-5 text-sm text-muted-foreground">{{ description }}</AlertDialogDescription>
        <slot />
      </AlertDialogContent>
    </AlertDialogPortal>
  </ShadcnAlertDialog>
</template>
