import type { Credentials } from "~~/shared/models/contracts";
import { signIn } from "~/services/auth-api";
import { useSession } from "~/stores/session";

export async function authenticate(
  credentials: Credentials,
  session: ReturnType<typeof useSession>,
) {
  await signIn(credentials);
  if (!(await session.load()))
    throw new Error("The session could not be loaded.");
}
