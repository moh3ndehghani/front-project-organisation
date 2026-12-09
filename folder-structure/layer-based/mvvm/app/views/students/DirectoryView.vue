<script setup lang="ts">
import { Plus, Search, Users } from '@lucide/vue'
import Button from '~/components/ui/Button.vue'
import Card from '~/components/ui/Card.vue'
import Input from '~/components/ui/Input.vue'
import Pagination from '~/components/ui/Pagination.vue'
import Select from '~/components/ui/Select.vue'
import StudentCard from '~/views/students/components/StudentCard.vue'
import StudentActions from '~/views/students/components/StudentActions.vue'
import StudentEditor from '~/views/students/components/StudentEditor.vue'

import { useDirectory } from '~/viewmodels/students/useDirectory'

const { data, error, refresh, classes, search, classId, page, adding, filterOptions, total, lastPage, firstIndex, visibleStudents, clearFilters, addedStudent, className, pageSize } = await useDirectory()
</script>

<template>
  <div class="flex flex-wrap items-end justify-between gap-4">
    <div>
      <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">Students</h1>
      <p class="mt-2 text-sm text-muted-foreground">{{ data?.students.length ?? 0 }} students in the directory</p>
    </div>
    <Button type="button" :disabled="!data" @click="adding = true"><Plus aria-hidden="true" /> Add student</Button>
  </div>

  <div class="mt-7 flex flex-col gap-3 sm:flex-row">
    <div class="relative w-full sm:max-w-sm">
      <Search class="pointer-events-none absolute top-3 left-3 size-4 text-muted-foreground" aria-hidden="true" />
      <Input v-model="search" class="pl-9" type="search" aria-label="Search students" placeholder="Search by name or email" />
    </div>
    <div class="sm:w-48">
      <Select v-model="classId" label="Filter by class" :options="filterOptions" />
    </div>
  </div>

  <p v-if="error" role="alert" class="mt-6 text-sm text-destructive">
    The student directory could not be loaded.
    <Button type="button" variant="ghost" size="sm" @click="refresh()">Try again</Button>
  </p>
  <Card v-else-if="!total" class="mt-5 grid justify-items-center gap-2 px-4 py-12 text-center">
    <Users class="size-6 text-muted-foreground" aria-hidden="true" />
    <h2 class="font-semibold">No students found</h2>
    <Button v-if="search || classId !== 'all'" type="button" variant="outline" size="sm" @click="clearFilters">Clear filters</Button>
  </Card>
  <template v-else>
    <div class="card-grid mt-5">
      <StudentCard
        v-for="student in visibleStudents"
        :key="student.id"
        :student="student"
        :class-name="className(classes, student.classId)"
      >
        <template #actions>
          <StudentActions :student="student" :classes="classes" @changed="refresh()" />
        </template>
      </StudentCard>
    </div>
    <div class="mt-5 flex flex-wrap items-center justify-between gap-3">
      <p aria-live="polite" class="text-sm text-muted-foreground">
        Showing {{ firstIndex + 1 }}–{{ Math.min(firstIndex + pageSize, total) }} of {{ total }}
      </p>
      <Pagination v-if="lastPage > 1" v-model="page" :total="total" :page-size="pageSize" />
    </div>
  </template>
  <StudentEditor v-model:open="adding" :classes="classes" @saved="addedStudent" />
</template>
