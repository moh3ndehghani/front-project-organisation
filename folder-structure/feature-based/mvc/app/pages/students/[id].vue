<script setup lang="ts">
import ProfileController from '~/features/students/controllers/ProfileController.vue'

definePageMeta({ layout: 'main', requiresAuth: true, key: route => route.path })
</script>

<template>
  <ProfileController />
</template>
