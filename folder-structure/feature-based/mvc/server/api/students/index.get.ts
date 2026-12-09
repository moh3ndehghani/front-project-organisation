export default defineEventHandler(async (event) => {
  requireSession(event)
  return { students: await readStudents(), classes: schoolClasses }
})
