export default defineEventHandler(async (event) => {
  requireSession(event)
  const id = getRouterParam(event, 'id')!
  const input = studentInput(await readBody(event))
  return updateStudents(students => {
    const student = { id, ...input }
    students[studentIndex(students, id)] = student
    return student
  })
})
