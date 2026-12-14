import type { Student, StudentInput } from "~/models/students/student.model";
import {
  createStudent,
  editStudent,
  removeStudent,
} from "~/services/student-api";

export function saveStudent(input: StudentInput, student?: Student) {
  return student ? editStudent(student.id, input) : createStudent(input);
}

export function deleteStudent(student: Student) {
  return removeStudent(student.id);
}
