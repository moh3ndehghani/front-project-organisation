<script setup lang="ts">
import { className, filterStudents, pageSize } from '~/entities/student/model/student'
import { fetchDirectory } from '~/entities/student/api/student-api'
import DirectoryView from '~/widgets/student-directory/ui/DirectoryView.vue'
import StudentDialogs from '~/features/manage-student/ui/StudentDialogs.vue'
import { useStudentMutations } from '~/features/manage-student/controllers/useStudentMutations'

const request = useRequestFetch()
const directory = useAsyncData('student-directory', () => fetchDirectory(request))
const { data, error, refresh } = directory
const classes = computed(() => data.value?.classes ?? [])
const search = ref('')
const classId = ref('all')
const page = ref(1)
const filterOptions = computed(() => [
  { value: 'all', label: 'All classes' },
  ...classes.value.map(item => ({ value: item.id, label: item.name })),
])
const results = computed(() => filterStudents(data.value?.students ?? [], search.value, classId.value))
const total = computed(() => results.value.length)
const lastPage = computed(() => Math.max(1, Math.ceil(total.value / pageSize)))
const firstIndex = computed(() => (page.value - 1) * pageSize)
const rows = computed(() => results.value
  .slice(firstIndex.value, firstIndex.value + pageSize)
  .map(student => ({ student, className: className(classes.value, student.classId) })))

watch([search, classId], () => { page.value = 1 })
watch(lastPage, last => { page.value = Math.min(page.value, last) })

function clearFilters() {
  search.value = ''
  classId.value = 'all'
  page.value = 1
}

const mutations = useStudentMutations(async (kind) => {
  if (kind === 'add') clearFilters()
  await refresh()
})
const { dialog, busy, error: mutationError } = mutations

await directory
</script>

<template>
  <DirectoryView
    :student-count="data?.students.length ?? 0"
    :can-add="!!data"
    :error="!!error"
    :search="search"
    :class-id="classId"
    :filter-options="filterOptions"
    :rows="rows"
    :total="total"
    :page="page"
    :page-size="pageSize"
    :last-page="lastPage"
    :first-result="firstIndex + 1"
    :last-result="Math.min(firstIndex + pageSize, total)"
    @search="search = $event"
    @filter="classId = $event"
    @page="page = $event"
    @clear-filters="clearFilters"
    @retry="refresh()"
    @add="mutations.openDialog({ kind: 'add' })"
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
