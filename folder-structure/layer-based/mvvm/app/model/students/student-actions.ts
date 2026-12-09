import type { Student, StudentInput } from "~~/shared/models/contracts";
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
