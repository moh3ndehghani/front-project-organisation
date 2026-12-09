<script setup lang="ts">
import DirectoryController from '~/widgets/student-directory/controllers/DirectoryController.vue'

definePageMeta({ layout: 'main', requiresAuth: true })
</script>

<template>
  <DirectoryController />
</template>
