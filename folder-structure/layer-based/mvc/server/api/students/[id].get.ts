export default defineEventHandler(async (event) => {
  requireSession(event)
  const students = await readStudents()
  const student = students[studentIndex(students, getRouterParam(event, 'id')!)]!
  return { student, classmates: chooseClassmates(students, student), classes: schoolClasses }
})
