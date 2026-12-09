<script setup lang="ts">
import DirectoryView from '~/widgets/student-directory/ui/DirectoryView.vue'

definePageMeta({ layout: 'main', requiresAuth: true })
</script>

<template>
  <DirectoryView />
</template>
