import { defineStore } from 'pinia'
import type { Student, StudentInput } from '~/entities/student/model/student.model'
import { createStudent, editStudent, removeStudent } from '~/entities/student/api/student-api'

export const useManageStudentStore = defineStore('manage-student', () => {
  const busy = ref(false)

  async function runMutation<T>(action: () => Promise<T>): Promise<T> {
    if (busy.value) throw new Error('A student change is already in progress.')
    busy.value = true
    try {
      return await action()
    } finally {
      busy.value = false
    }
  }

  function save(input: StudentInput, student?: Student) {
    return runMutation(() => student ? editStudent(student.id, input) : createStudent(input))
  }

  function remove(student: Student) {
    return runMutation(() => removeStudent(student.id))
  }

  return { busy, save, remove }
})
