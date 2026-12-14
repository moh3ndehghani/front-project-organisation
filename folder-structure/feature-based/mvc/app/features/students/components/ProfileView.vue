<script setup lang="ts">
import { ArrowLeft, Mail } from '@lucide/vue'
import Avatar from '~/shared/components/Avatar.vue'
import Badge from '~/shared/components/Badge.vue'
import Button from '~/shared/components/Button.vue'
import Card from '~/shared/components/Card.vue'
import StudentCard from '~/features/students/components/StudentCard.vue'
import StudentActions from '~/features/students/components/StudentActions.vue'


import type { Student } from '~/features/students/model/student.model'
import { initials } from '~/features/students/model/student'

defineProps<{
  student?: Student
  studentClass: string
  classmates: { student: Student; className: string }[]
  error: string
  canRetry: boolean
}>()

const emit = defineEmits<{
  edit: [student: Student]
  remove: [student: Student]
  retry: []
}>()
</script>

<template>
  <Button as-child variant="ghost" class="mb-6 -ml-3">
    <NuxtLink to="/students"><ArrowLeft aria-hidden="true" /> Back to students</NuxtLink>
  </Button>

  <div v-if="error" role="alert">
    <h1 class="text-3xl font-bold">{{ error }}</h1>
    <Button v-if="canRetry" type="button" class="mt-4" @click="emit('retry')">Try again</Button>
  </div>
  <template v-else-if="student">
    <Card class="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
      <Avatar :initials="initials(student.name)" class="size-16 text-lg" />
      <div class="min-w-0">
        <h1 class="break-words text-3xl font-bold tracking-tight sm:text-4xl">{{ student.name }}</h1>
        <div class="mt-2 flex flex-wrap items-center gap-3">
          <Badge>{{ studentClass }}</Badge>
          <a :href="'mailto:' + student.email" class="inline-flex items-center gap-2 break-all text-sm text-muted-foreground hover:text-primary">
            <Mail class="size-4 shrink-0" aria-hidden="true" /> {{ student.email }}
          </a>
        </div>
      </div>
    </Card>

    <section class="mt-9" aria-labelledby="classmates">
      <h2 id="classmates" class="mb-4 text-2xl font-bold tracking-tight">Classmates</h2>
      <div v-if="classmates.length" class="card-grid">
        <StudentCard
          v-for="{ student: classmate, className } in classmates"
          :key="classmate.id"
          :student="classmate"
          :class-name="className"
        >
          <template #actions>
            <StudentActions :student="classmate" @edit="emit('edit', classmate)" @remove="emit('remove', classmate)" />
          </template>
        </StudentCard>
      </div>
      <p v-else class="text-sm text-muted-foreground">No other students are enrolled in this class.</p>
    </section>
  </template>
</template>
