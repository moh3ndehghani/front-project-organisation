<script setup lang="ts">
import type { SchoolClass, Student } from '#shared/contracts'
import Button from '~/shared/ui/Button.vue'
import Dialog from '~/shared/ui/Dialog.vue'
import Input from '~/shared/ui/Input.vue'
import Label from '~/shared/ui/Label.vue'
import Select from '~/shared/ui/Select.vue'
import { storeToRefs } from 'pinia'
import { useManageStudentStore } from '~/features/manage-student/stores/manage-student'
import { errorMessage } from '~/shared/lib/http-error'

const props = defineProps<{ classes: SchoolClass[]; student?: Student }>()
const emit = defineEmits<{ saved: [student: Student] }>()
const open = defineModel<boolean>('open', { required: true })
const name = ref('')
const email = ref('')
const classId = ref('')
const students = useManageStudentStore()
const { busy } = storeToRefs(students)
const error = ref('')
const id = useId()
const options = computed(() => props.classes.map(item => ({ value: item.id, label: item.name })))

watch(open, (isOpen) => {
  if (!isOpen) return
  name.value = props.student?.name ?? ''
  email.value = props.student?.email ?? ''
  classId.value = props.student?.classId ?? ''
  error.value = ''
})

async function submit() {
  if (busy.value) return
  if (!classId.value) {
    error.value = 'Select a class.'
    return
  }
  error.value = ''
  try {
    const saved = await students.save({ name: name.value, email: email.value, classId: classId.value }, props.student)
    open.value = false
    emit('saved', saved)
  } catch (cause) {
    error.value = errorMessage(cause, 'The student could not be saved.')
  }
}
</script>

<template>
  <Dialog
    v-model:open="open"
    :title="student ? 'Edit student' : 'Add student'"
    description="Enter the student’s contact information and class."
    :busy="busy"
  >
    <form class="grid gap-4" @submit.prevent="submit">
      <div class="grid gap-1.5">
        <Label :for="`${id}-name`">Full name</Label>
        <Input :id="`${id}-name`" v-model="name" required maxlength="100" />
      </div>
      <div class="grid gap-1.5">
        <Label :for="`${id}-email`">Email</Label>
        <Input :id="`${id}-email`" v-model="email" type="email" required maxlength="200" />
      </div>
      <div class="grid gap-1.5">
        <Label :for="`${id}-class`">Class</Label>
        <Select :id="`${id}-class`" v-model="classId" :options="options" placeholder="Select a class" />
      </div>
      <p v-if="error" role="alert" class="text-sm text-destructive">{{ error }}</p>
      <div class="mt-2 flex justify-end gap-2">
        <Button type="button" variant="outline" :disabled="busy" @click="open = false">Cancel</Button>
        <Button type="submit" :disabled="busy">{{ busy ? 'Saving…' : student ? 'Save changes' : 'Add student' }}</Button>
      </div>
    </form>
  </Dialog>
</template>
