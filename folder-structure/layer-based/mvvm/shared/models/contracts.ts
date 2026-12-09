export interface UserInfo {
  name: string
  email: string
  role: string
}

export interface Credentials {
  email: string
  password: string
}

export interface StudentInput {
  name: string
  email: string
  classId: string
}

export interface Student extends StudentInput {
  id: string
}

export interface SchoolClass {
  id: string
  name: string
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
