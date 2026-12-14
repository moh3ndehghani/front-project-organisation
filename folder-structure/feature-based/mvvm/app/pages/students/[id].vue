<script setup lang="ts">
import ProfileView from '~/features/students/components/ProfileView.vue'

definePageMeta({ layout: 'main', requiresAuth: true, key: route => route.path })
</script>

<template>
  <ProfileView />
</template>
