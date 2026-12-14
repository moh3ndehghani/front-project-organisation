import { authenticate } from '~/features/auth/model/login'
import { useSession } from '~/features/auth/stores/session'
import { errorMessage } from '~/shared/lib/http-error'

export function useLogin() {
  const route = useRoute()
  const session = useSession()
  const email = ref('')
  const password = ref('')
  const busy = ref(false)
  const error = ref('')

  async function submit() {
    if (busy.value) return
    busy.value = true
    error.value = ''
    try {
      await authenticate({ email: email.value, password: password.value }, session)
      const redirect = route.query.redirect
      const target = typeof redirect === 'string' && /^\/students(?:\/[^/?#]+)?(?:[?#].*)?$/.test(redirect)
        ? redirect
        : '/students'
      await navigateTo(target)
    } catch (cause) {
      error.value = errorMessage(cause, 'Sign in failed. Try again.')
    } finally {
      busy.value = false
    }
  }

  return { email, password, busy, error, submit }
}
