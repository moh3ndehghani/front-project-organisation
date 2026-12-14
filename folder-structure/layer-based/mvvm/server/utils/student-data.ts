import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import type { Student, StudentInput } from "~~/app/models/students/student.model";
import seed from "../mock/db.json";

export const schoolClasses = seed.classes;

function dataFile() {
  return resolve(useRuntimeConfig().mockDataFile);
}

export async function readStudents(): Promise<Student[]> {
  try {
    return JSON.parse(await readFile(dataFile(), "utf8"));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT")
      return structuredClone(seed.students);
    throw error;
  }
}

// Serialize writes in the local mock server so requests cannot overwrite one another.
let previousWrite: Promise<unknown> = Promise.resolve();

export function updateStudents<T>(
  update: (students: Student[]) => T,
): Promise<T> {
  const write = previousWrite.then(async () => {
    const students = await readStudents();
    const result = update(students);
    const file = dataFile();
    const temporaryFile = file + ".tmp";
    await mkdir(dirname(file), { recursive: true });
    await writeFile(temporaryFile, JSON.stringify(students, null, 2) + "\n");
    await rename(temporaryFile, file);
    return result;
  });
  previousWrite = write.catch(() => {});
  return write;
}

export function studentInput(
  body: Partial<StudentInput> | undefined,
): StudentInput {
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email =
    typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const classId = schoolClasses.find((item) => item.id === body?.classId)?.id;
  if (
    !name ||
    name.length > 100 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 200 ||
    !classId
  ) {
    throw createError({
      statusCode: 400,
      statusMessage: "Enter a name, a valid email, and a class.",
    });
  }
  return { name, email, classId };
}

export function studentIndex(students: Student[], id: string) {
  const index = students.findIndex((student) => student.id === id);
  if (index < 0)
    throw createError({ statusCode: 404, statusMessage: "Student not found." });
  return index;
}

export function addStudent(students: Student[], input: StudentInput) {
  const student = { id: randomUUID(), ...input };
  students.unshift(student);
  return student;
}

export function chooseClassmates(students: Student[], student: Student) {
  const classmates = students.filter(
    (candidate) =>
      candidate.classId === student.classId && candidate.id !== student.id,
  );
  for (let index = classmates.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    const candidate = classmates[index]!;
    classmates[index] = classmates[other]!;
    classmates[other] = candidate;
  }
  return classmates.slice(0, 3);
}
