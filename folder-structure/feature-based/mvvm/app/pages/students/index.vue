<script setup lang="ts">
import DirectoryView from '~/features/students/components/DirectoryView.vue'

definePageMeta({ layout: 'main', requiresAuth: true })
</script>

<template>
  <DirectoryView />
</template>
