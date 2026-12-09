export default defineEventHandler(async (event) => {
  requireSession(event)
  const id = getRouterParam(event, 'id')!
  await updateStudents(students => students.splice(studentIndex(students, id), 1))
  setResponseStatus(event, 204)
  return null
})
