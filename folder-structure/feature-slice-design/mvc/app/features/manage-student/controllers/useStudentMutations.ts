import type { StudentInput } from "~/entities/student/model/student.model";
import { errorMessage } from "~/shared/lib/http-error";
import { storeToRefs } from "pinia";
import { useManageStudentStore } from "~/features/manage-student/stores/manage-student";
import type { StudentDialog } from "~/features/manage-student/ui/student-dialog";

export function useStudentMutations(
  onChanged: (kind: StudentDialog["kind"]) => Promise<void>,
) {
  const dialog = shallowRef<StudentDialog | null>(null);
  const students = useManageStudentStore();
  const { busy } = storeToRefs(students);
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
    error.value = "";
    try {
      await action();
    } catch (cause) {
      error.value = errorMessage(cause, fallback);
      return;
    }
    dialog.value = null;
    await onChanged(kind);
  }

  async function save(input: StudentInput) {
    const current = dialog.value;
    if (current?.kind === "add") {
      await mutate(
        "add",
        () => students.save(input),
        "The student could not be saved.",
      );
    } else if (current?.kind === "edit") {
      await mutate(
        "edit",
        () => students.save(input, current.student),
        "The student could not be saved.",
      );
    }
  }

  async function remove() {
    const current = dialog.value;
    if (current?.kind === "remove") {
      await mutate(
        "remove",
        () => students.remove(current.student),
        "The student could not be removed.",
      );
    }
  }

  return { dialog, busy, error, openDialog, closeDialog, save, remove };
}
