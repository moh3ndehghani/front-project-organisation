<script setup lang="ts">
defineProps<{ tone?: 'muted' | 'error' }>()
</script>

<template>
  <p class="text-sm" :class="tone === 'error' ? 'text-destructive' : 'text-muted-foreground'">
    <slot />
  </p>
</template>
