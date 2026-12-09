export default defineEventHandler(async (event) => {
  requireSession(event)
  const input = studentInput(await readBody(event))
  const student = await updateStudents(students => addStudent(students, input))
  setResponseStatus(event, 201)
  return student
})
