<script setup lang="ts">
import DirectoryController from '~/features/students/controllers/DirectoryController.vue'

definePageMeta({ layout: 'main', requiresAuth: true })
</script>

<template>
  <DirectoryController />
</template>
