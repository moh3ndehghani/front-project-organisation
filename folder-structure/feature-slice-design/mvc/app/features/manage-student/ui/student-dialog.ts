import type { Student } from "~/entities/student/model/student.model";

export type StudentDialog =
  | { kind: "add" }
  | { kind: "edit" | "remove"; student: Student };
