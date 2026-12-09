<script setup lang="ts">
import DirectoryView from '~/views/students/DirectoryView.vue'

definePageMeta({ layout: 'main', requiresAuth: true })
</script>

<template>
  <DirectoryView />
</template>
