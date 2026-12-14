<script setup lang="ts">
import { Pencil, Trash2 } from '@lucide/vue'
import type { Student } from '~/features/students/model/student.model'
import Button from '~/shared/components/Button.vue'

defineProps<{ student: Student }>()
const emit = defineEmits<{ edit: []; remove: [] }>()
</script>

<template>
  <Button type="button" variant="ghost" size="sm" :aria-label="`Edit ${student.name}`" @click="emit('edit')">
    <Pencil aria-hidden="true" /> Edit
  </Button>
  <Button type="button" variant="ghost" size="sm" class="text-destructive" :aria-label="`Remove ${student.name}`" @click="emit('remove')">
    <Trash2 aria-hidden="true" /> Remove
  </Button>
</template>
