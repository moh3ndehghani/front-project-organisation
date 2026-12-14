import type { SchoolClass } from './school-class.model'

export interface StudentInput {
  name: string
  email: string
  classId: string
}

export interface Student extends StudentInput {
  id: string
}

export interface StudentDirectory {
  students: Student[]
  classes: SchoolClass[]
}

export interface StudentProfile {
  student: Student
  classmates: Student[]
  classes: SchoolClass[]
}
