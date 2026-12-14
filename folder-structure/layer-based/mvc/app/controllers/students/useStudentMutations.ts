import type { StudentInput } from "~/models/students/student.model";
import { errorMessage } from "~/shared/lib/http-error";
import {
  createStudent,
  editStudent,
  removeStudent,
} from "~/services/student-api";
import type { StudentDialog } from "~/views/students/components/student-dialog";

export function useStudentMutations(
  onChanged: (kind: StudentDialog["kind"]) => Promise<void>,
) {
  const dialog = shallowRef<StudentDialog | null>(null);
  const busy = ref(false);
  const error = ref("");

  function openDialog(next: StudentDialog) {
    if (busy.value) return;
    error.value = "";
    dialog.value = next;
  }

  function closeDialog() {
    if (!busy.value) dialog.value = null;
  }

  async function mutate(
    kind: StudentDialog["kind"],
    action: () => Promise<unknown>,
    fallback: string,
  ) {
    if (busy.value) return;
    busy.value = true;
    error.value = "";
    try {
      await action();
    } catch (cause) {
      error.value = errorMessage(cause, fallback);
      return;
    } finally {
      busy.value = false;
    }
    dialog.value = null;
    await onChanged(kind);
  }

  async function save(input: StudentInput) {
    const current = dialog.value;
    if (current?.kind === "add") {
      await mutate(
        "add",
        () => createStudent(input),
        "The student could not be saved.",
      );
    } else if (current?.kind === "edit") {
      await mutate(
        "edit",
        () => editStudent(current.student.id, input),
        "The student could not be saved.",
      );
    }
  }

  async function remove() {
    const current = dialog.value;
    if (current?.kind === "remove") {
      await mutate(
        "remove",
        () => removeStudent(current.student.id),
        "The student could not be removed.",
      );
    }
  }

  return { dialog, busy, error, openDialog, closeDialog, save, remove };
}
