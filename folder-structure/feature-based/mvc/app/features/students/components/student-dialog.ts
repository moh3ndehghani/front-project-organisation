import type { Student } from "~/features/students/model/student.model";

export type StudentDialog =
  | { kind: "add" }
  | { kind: "edit" | "remove"; student: Student };
