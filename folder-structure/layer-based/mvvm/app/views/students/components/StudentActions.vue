<script setup lang="ts">
import { Pencil, Trash2 } from '@lucide/vue'
import { AlertDialogCancel } from 'reka-ui'
import type { SchoolClass, Student } from '~~/shared/models/contracts'
import Button from '~/components/ui/Button.vue'
import AlertDialog from '~/components/ui/AlertDialog.vue'
import StudentEditor from '~/views/students/components/StudentEditor.vue'
import { deleteStudent } from '~/model/students/student-actions'
import { errorMessage } from '~/lib/http-error'

const props = defineProps<{ student: Student; classes: SchoolClass[] }>()
const emit = defineEmits<{ changed: [] }>()
const editing = ref(false)
const confirming = ref(false)
const busy = ref(false)
const error = ref('')

function askToRemove() {
  error.value = ''
  confirming.value = true
}

async function remove() {
  if (busy.value) return
  busy.value = true
  error.value = ''
  try {
    await deleteStudent(props.student)
    confirming.value = false
    emit('changed')
  } catch (cause) {
    error.value = errorMessage(cause, 'The student could not be removed.')
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <Button type="button" variant="ghost" size="sm" :aria-label="`Edit ${student.name}`" @click="editing = true">
    <Pencil aria-hidden="true" /> Edit
  </Button>
  <Button type="button" variant="ghost" size="sm" class="text-destructive" :aria-label="`Remove ${student.name}`" @click="askToRemove">
    <Trash2 aria-hidden="true" /> Remove
  </Button>
  <StudentEditor v-model:open="editing" :student="student" :classes="classes" @saved="emit('changed')" />
  <AlertDialog
    v-model:open="confirming"
    title="Remove student?"
    :description="`${student.name} will be removed from the directory.`"
    :busy="busy"
  >
    <p v-if="error" role="alert" class="mb-4 text-sm text-destructive">{{ error }}</p>
    <div class="flex justify-end gap-2">
      <AlertDialogCancel as-child>
        <Button type="button" variant="outline" :disabled="busy">Cancel</Button>
      </AlertDialogCancel>
      <Button type="button" variant="destructive" :disabled="busy" @click="remove">{{ busy ? 'Removing…' : 'Remove student' }}</Button>
    </div>
  </AlertDialog>
</template>
