<script setup lang="ts">
import { Pencil, Trash2 } from '@lucide/vue'
import { AlertDialogCancel } from 'reka-ui'
import type { SchoolClass } from '~/entities/student/model/school-class.model'
import type { Student } from '~/entities/student/model/student.model'
import Button from '~/shared/components/Button.vue'
import AlertDialog from '~/shared/components/AlertDialog.vue'
import StudentEditor from '~/features/manage-student/ui/StudentEditor.vue'
import { storeToRefs } from 'pinia'
import { useManageStudentStore } from '~/features/manage-student/stores/manage-student'
import { errorMessage } from '~/shared/lib/http-error'

const props = defineProps<{ student: Student; classes: SchoolClass[] }>()
const emit = defineEmits<{ changed: [] }>()
const editing = ref(false)
const confirming = ref(false)
const students = useManageStudentStore()
const { busy } = storeToRefs(students)
const error = ref('')

function askToRemove() {
  error.value = ''
  confirming.value = true
}

async function remove() {
  if (busy.value) return
  error.value = ''
  try {
    await students.remove(props.student)
    confirming.value = false
    emit('changed')
  } catch (cause) {
    error.value = errorMessage(cause, 'The student could not be removed.')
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
