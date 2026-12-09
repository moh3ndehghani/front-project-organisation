import { fetchDirectory } from '~/features/students/api/student-api'
import { className, filterStudents, pageSize } from '~/features/students/model/student'

export async function useDirectory() {
  const request = useRequestFetch()
  const directory = useAsyncData('student-directory', () => fetchDirectory(request))
  const { data, error, refresh } = directory
  const classes = computed(() => data.value?.classes ?? [])
  const search = ref('')
  const classId = ref('all')
  const page = ref(1)
  const adding = ref(false)
  const filterOptions = computed(() => [
    { value: 'all', label: 'All classes' },
    ...classes.value.map(item => ({ value: item.id, label: item.name })),
  ])
  const results = computed(() => filterStudents(data.value?.students ?? [], search.value, classId.value))
  const total = computed(() => results.value.length)
  const lastPage = computed(() => Math.max(1, Math.ceil(total.value / pageSize)))
  const firstIndex = computed(() => (page.value - 1) * pageSize)
  const visibleStudents = computed(() => results.value.slice(firstIndex.value, firstIndex.value + pageSize))

  watch([search, classId], () => { page.value = 1 })
  watch(lastPage, (last) => { page.value = Math.min(page.value, last) })

  function clearFilters() {
    search.value = ''
    classId.value = 'all'
    page.value = 1
  }

  async function addedStudent() {
    clearFilters()
    await refresh()
  }

  await directory

  return { data, error, refresh, classes, search, classId, page, adding, filterOptions, total, lastPage, firstIndex, visibleStudents, clearFilters, addedStudent, className, pageSize }
}
