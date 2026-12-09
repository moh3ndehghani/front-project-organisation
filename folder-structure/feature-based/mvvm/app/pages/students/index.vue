<script setup lang="ts">
import DirectoryView from '~/features/students/ui/DirectoryView.vue'

definePageMeta({ layout: 'main', requiresAuth: true })
</script>

<template>
  <DirectoryView />
</template>
