<script setup lang="ts">
import { ArrowLeft, Mail } from '@lucide/vue'
import Avatar from '~/shared/components/Avatar.vue'
import Badge from '~/shared/components/Badge.vue'
import Button from '~/shared/components/Button.vue'
import Card from '~/shared/components/Card.vue'
import StudentCard from '~/features/students/components/StudentCard.vue'
import StudentActions from '~/features/students/components/StudentActions.vue'

import { useProfile } from '~/features/students/viewmodels/useProfile'

const { data, error, refresh, className, initials, httpStatus } = await useProfile()
</script>

<template>
  <Button as-child variant="ghost" class="mb-6 -ml-3">
    <NuxtLink to="/students"><ArrowLeft aria-hidden="true" /> Back to students</NuxtLink>
  </Button>

  <div v-if="error" role="alert">
    <h1 class="text-3xl font-bold">{{ httpStatus(error) === 404 ? 'Student not found' : 'Could not load student' }}</h1>
    <Button v-if="httpStatus(error) !== 404" type="button" class="mt-4" @click="refresh()">Try again</Button>
  </div>
  <template v-else-if="data">
    <Card class="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:p-8">
      <Avatar :initials="initials(data.student.name)" class="size-16 text-lg" />
      <div class="min-w-0">
        <h1 class="break-words text-3xl font-bold tracking-tight sm:text-4xl">{{ data.student.name }}</h1>
        <div class="mt-2 flex flex-wrap items-center gap-3">
          <Badge>{{ className(data.classes, data.student.classId) }}</Badge>
          <a :href="'mailto:' + data.student.email" class="inline-flex items-center gap-2 break-all text-sm text-muted-foreground hover:text-primary">
            <Mail class="size-4 shrink-0" aria-hidden="true" /> {{ data.student.email }}
          </a>
        </div>
      </div>
    </Card>

    <section class="mt-9" aria-labelledby="classmates">
      <h2 id="classmates" class="mb-4 text-2xl font-bold tracking-tight">Classmates</h2>
      <div v-if="data.classmates.length" class="card-grid">
        <StudentCard
          v-for="student in data.classmates"
          :key="student.id"
          :student="student"
          :class-name="className(data.classes, student.classId)"
        >
          <template #actions>
            <StudentActions :student="student" :classes="data.classes" @changed="refresh()" />
          </template>
        </StudentCard>
      </div>
      <p v-else class="text-sm text-muted-foreground">No other students are enrolled in this class.</p>
    </section>
  </template>
</template>
