<script setup lang="ts">
import { AlertDialogCancel } from 'reka-ui'
import type { SchoolClass } from '~/features/students/model/school-class.model'
import type { StudentInput } from '~/features/students/model/student.model'
import AlertDialog from '~/shared/components/AlertDialog.vue'
import Button from '~/shared/components/Button.vue'
import StudentEditor from './StudentEditor.vue'
import type { StudentDialog } from './student-dialog'

defineProps<{ dialog: StudentDialog | null; classes: SchoolClass[]; busy: boolean; error: string }>()
const emit = defineEmits<{ save: [input: StudentInput]; remove: []; close: [] }>()
</script>

<template>
  <AlertDialog
    v-if="dialog?.kind === 'remove'"
    :open="true"
    title="Remove student?"
    :description="`${dialog.student.name} will be removed from the directory.`"
    :busy="busy"
    @update:open="!$event && emit('close')"
  >
    <p v-if="error" role="alert" class="mb-4 text-sm text-destructive">{{ error }}</p>
    <div class="flex justify-end gap-2">
      <AlertDialogCancel as-child>
        <Button type="button" variant="outline" :disabled="busy">Cancel</Button>
      </AlertDialogCancel>
      <Button type="button" variant="destructive" :disabled="busy" @click="emit('remove')">{{ busy ? 'Removing…' : 'Remove student' }}</Button>
    </div>
  </AlertDialog>
  <StudentEditor
    v-else-if="dialog"
    :student="dialog.kind === 'edit' ? dialog.student : undefined"
    :classes="classes"
    :busy="busy"
    :error="error"
    @submit="emit('save', $event)"
    @close="emit('close')"
  />
</template>
