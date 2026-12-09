<script setup lang="ts">
import { Plus, Search, Users } from '@lucide/vue'
import Button from '~/components/ui/Button.vue'
import Card from '~/components/ui/Card.vue'
import Input from '~/components/ui/Input.vue'
import Pagination from '~/components/ui/Pagination.vue'
import Select from '~/components/ui/Select.vue'
import StudentCard from '~/views/students/components/StudentCard.vue'
import StudentActions from '~/views/students/components/StudentActions.vue'

import type { Student } from '~~/shared/models/contracts'

defineProps<{
  studentCount: number
  canAdd: boolean
  error: boolean
  search: string
  classId: string
  filterOptions: { value: string; label: string }[]
  rows: { student: Student; className: string }[]
  total: number
  page: number
  pageSize: number
  lastPage: number
  firstResult: number
  lastResult: number
}>()

const emit = defineEmits<{
  add: []
  edit: [student: Student]
  remove: [student: Student]
  search: [value: string]
  filter: [classId: string]
  page: [value: number]
  clearFilters: []
  retry: []
}>()
</script>

<template>
  <div class="flex flex-wrap items-end justify-between gap-4">
    <div>
      <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">Students</h1>
      <p class="mt-2 text-sm text-muted-foreground">{{ studentCount }} students in the directory</p>
    </div>
    <Button type="button" :disabled="!canAdd" @click="emit('add')"><Plus aria-hidden="true" /> Add student</Button>
  </div>

  <div class="mt-7 flex flex-col gap-3 sm:flex-row">
    <div class="relative w-full sm:max-w-sm">
      <Search class="pointer-events-none absolute top-3 left-3 size-4 text-muted-foreground" aria-hidden="true" />
      <Input :model-value="search" @update:model-value="emit('search', String($event ?? ''))" class="pl-9" type="search" aria-label="Search students" placeholder="Search by name or email" />
    </div>
    <div class="sm:w-48">
      <Select :model-value="classId" @update:model-value="emit('filter', $event)" label="Filter by class" :options="filterOptions" />
    </div>
  </div>

  <p v-if="error" role="alert" class="mt-6 text-sm text-destructive">
    The student directory could not be loaded.
    <Button type="button" variant="ghost" size="sm" @click="emit('retry')">Try again</Button>
  </p>
  <Card v-else-if="!total" class="mt-5 grid justify-items-center gap-2 px-4 py-12 text-center">
    <Users class="size-6 text-muted-foreground" aria-hidden="true" />
    <h2 class="font-semibold">No students found</h2>
    <Button v-if="search || classId !== 'all'" type="button" variant="outline" size="sm" @click="emit('clearFilters')">Clear filters</Button>
  </Card>
  <template v-else>
    <div class="card-grid mt-5">
      <StudentCard
        v-for="{ student, className } in rows"
        :key="student.id"
        :student="student"
        :class-name="className"
      >
        <template #actions>
          <StudentActions :student="student" @edit="emit('edit', student)" @remove="emit('remove', student)" />
        </template>
      </StudentCard>
    </div>
    <div class="mt-5 flex flex-wrap items-center justify-between gap-3">
      <p aria-live="polite" class="text-sm text-muted-foreground">
        Showing {{ firstResult }}–{{ lastResult }} of {{ total }}
      </p>
      <Pagination v-if="lastPage > 1" :model-value="page" @update:model-value="emit('page', $event)" :total="total" :page-size="pageSize" />
    </div>
  </template>
</template>
