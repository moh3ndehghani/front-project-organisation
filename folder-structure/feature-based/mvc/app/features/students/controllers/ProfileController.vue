<script setup lang="ts">
import { httpStatus } from '~/shared/lib/http-error'
import { className } from '~/features/students/model/student'
import { fetchStudent } from '~/features/students/api/student-api'
import ProfileView from '~/features/students/components/ProfileView.vue'
import StudentDialogs from '~/features/students/components/StudentDialogs.vue'
import { useStudentMutations } from './useStudentMutations'

const id = String(useRoute().params.id)
const request = useRequestFetch()
const event = useRequestEvent()
const { data, error, refresh } = await useAsyncData(`student-profile:${id}`, () => fetchStudent(request, id))

const notFound = computed(() => httpStatus(error.value) === 404)
if (event && notFound.value) setResponseStatus(event, 404)

const errorMessage = computed(() => {
  if (notFound.value) return 'Student not found'
  return error.value ? 'Could not load student' : ''
})
const classes = computed(() => data.value?.classes ?? [])
const studentClass = computed(() => className(classes.value, data.value?.student.classId ?? ''))
const classmates = computed(() => (data.value?.classmates ?? [])
  .map(student => ({ student, className: className(classes.value, student.classId) })))
const mutations = useStudentMutations(() => refresh())
const { dialog, busy, error: mutationError } = mutations
</script>

<template>
  <ProfileView
    :student="data?.student"
    :student-class="studentClass"
    :classmates="classmates"
    :error="errorMessage"
    :can-retry="!notFound"
    @retry="refresh()"
    @edit="mutations.openDialog({ kind: 'edit', student: $event })"
    @remove="mutations.openDialog({ kind: 'remove', student: $event })"
  />
  <StudentDialogs
    :dialog="dialog"
    :classes="classes"
    :busy="busy"
    :error="mutationError"
    @save="mutations.save"
    @remove="mutations.remove"
    @close="mutations.closeDialog"
  />
</template>
