import { fetchStudent } from '~/features/students/api/student-api'
import { className, initials } from '~/features/students/model/student'
import { httpStatus } from '~/shared/lib/http-error'

export async function useProfile() {
  const route = useRoute()
  const id = String(route.params.id)
  const request = useRequestFetch()
  const event = useRequestEvent()
  const { data, error, refresh } = await useAsyncData(`student-profile:${id}`, () => fetchStudent(request, id))

  if (event && httpStatus(error.value) === 404) {
    setResponseStatus(event, 404)
  }

  return { data, error, refresh, className, initials, httpStatus }
}
