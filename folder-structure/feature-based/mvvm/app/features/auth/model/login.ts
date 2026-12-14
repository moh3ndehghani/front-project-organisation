import type { Credentials } from './auth.model'
import { signIn } from '~/features/auth/api/auth-api'
import { useSession } from '~/features/auth/stores/session'

export async function authenticate(credentials: Credentials, session: ReturnType<typeof useSession>) {
  await signIn(credentials)
  if (!await session.load()) throw new Error('The session could not be loaded.')
}
