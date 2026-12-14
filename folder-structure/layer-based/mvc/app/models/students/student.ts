import type { SchoolClass } from "./school-class.model";
import type { Student } from "./student.model";

export const pageSize = 6;

export function filterStudents(
  students: Student[],
  search: string,
  classId: string,
) {
  const query = search.trim().toLocaleLowerCase();
  return students.filter(
    (student) =>
      (classId === "all" || student.classId === classId) &&
      (student.name.toLocaleLowerCase().includes(query) ||
        student.email.toLocaleLowerCase().includes(query)),
  );
}

export function className(classes: SchoolClass[], id: string) {
  return classes.find((item) => item.id === id)?.name ?? id;
}

export function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toLocaleUpperCase();
}
