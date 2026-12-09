import type { Student } from "#shared/contracts";

export type StudentDialog =
  | { kind: "add" }
  | { kind: "edit" | "remove"; student: Student };
