<script setup lang="ts">
import DirectoryController from '~/controllers/students/DirectoryController.vue'

definePageMeta({ layout: 'main', requiresAuth: true })
</script>

<template>
  <DirectoryController />
</template>
