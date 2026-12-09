<script setup lang="ts">
import ProfileController from '~/controllers/students/ProfileController.vue'

definePageMeta({ layout: 'main', requiresAuth: true, key: route => route.path })
</script>

<template>
  <ProfileController />
</template>
