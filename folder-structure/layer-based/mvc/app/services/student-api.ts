import type {
  Student,
  StudentDirectory,
  StudentInput,
  StudentProfile,
} from "~~/shared/models/contracts";

export function fetchDirectory(request: typeof $fetch) {
  return request<StudentDirectory>("/api/students");
}

export function fetchStudent(request: typeof $fetch, id: string) {
  return request<StudentProfile>(`/api/students/${encodeURIComponent(id)}`);
}

export function createStudent(input: StudentInput) {
  return $fetch<Student>("/api/students", { method: "POST", body: input });
}

export function editStudent(id: string, input: StudentInput) {
  return $fetch<Student>(`/api/students/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: input,
  });
}

export function removeStudent(id: string) {
  return $fetch(`/api/students/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}
