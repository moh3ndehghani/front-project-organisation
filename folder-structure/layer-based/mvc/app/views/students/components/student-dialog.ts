import type { Student } from "~/models/students/student.model";

export type StudentDialog =
  | { kind: "add" }
  | { kind: "edit" | "remove"; student: Student };
