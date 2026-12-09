import type { Student } from "~~/shared/models/contracts";

export type StudentDialog =
  | { kind: "add" }
  | { kind: "edit" | "remove"; student: Student };
