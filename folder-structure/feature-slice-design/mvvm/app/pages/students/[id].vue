<script setup lang="ts">
import ProfileView from '~/widgets/student-profile/ui/ProfileView.vue'

definePageMeta({ layout: 'main', requiresAuth: true, key: route => route.path })
</script>

<template>
  <ProfileView />
</template>
