<script setup lang="ts">
import SharedText from '~/shared/components/text.vue'
import type { SchoolClass } from '~/features/students/model/school-class.model'
import type { Student, StudentInput } from '~/features/students/model/student.model'
import Button from '~/shared/components/Button.vue'
import Dialog from '~/shared/components/Dialog.vue'
import Input from '~/shared/components/Input.vue'
import Label from '~/shared/components/Label.vue'
import Select from '~/shared/components/Select.vue'

const props = defineProps<{ classes: SchoolClass[]; student?: Student; busy: boolean; error: string }>()
const emit = defineEmits<{ submit: [input: StudentInput]; close: [] }>()
const name = ref(props.student?.name ?? '')
const email = ref(props.student?.email ?? '')
const classId = ref(props.student?.classId ?? '')
const validationError = ref('')
const id = useId()
const options = computed(() => props.classes.map(item => ({ value: item.id, label: item.name })))

function submit() {
  if (props.busy) return
  validationError.value = classId.value ? '' : 'Select a class.'
  if (validationError.value) return
  emit('submit', { name: name.value, email: email.value, classId: classId.value })
}
</script>

<template>
  <Dialog
    :open="true"
    @update:open="!$event && emit('close')"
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
      <SharedText v-if="validationError || error" role="alert" tone="error">{{ validationError || error }}</SharedText>
      <div class="mt-2 flex justify-end gap-2">
        <Button type="button" variant="outline" :disabled="busy" @click="emit('close')">Cancel</Button>
        <Button type="submit" :disabled="busy">{{ busy ? 'Saving…' : student ? 'Save changes' : 'Add student' }}</Button>
      </div>
    </form>
  </Dialog>
</template>
