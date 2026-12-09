<script setup lang="ts">
import ProfileView from '~/views/students/ProfileView.vue'

definePageMeta({ layout: 'main', requiresAuth: true, key: route => route.path })
</script>

<template>
  <ProfileView />
</template>
