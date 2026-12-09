import { useSignInStore } from '~/features/sign-in/stores/sign-in'
import { storeToRefs } from 'pinia'
import { errorMessage } from '~/shared/lib/http-error'

export function useLogin() {
  const route = useRoute()
  const signInStore = useSignInStore()
  const email = ref('')
  const password = ref('')
  const { busy } = storeToRefs(signInStore)
  const error = ref('')

  async function submit() {
    if (busy.value) return
    error.value = ''
    try {
      await signInStore.authenticate({ email: email.value, password: password.value })
      const redirect = route.query.redirect
      const target = typeof redirect === 'string' && /^\/students(?:\/[^/?#]+)?(?:[?#].*)?$/.test(redirect)
        ? redirect
        : '/students'
      await navigateTo(target)
    } catch (cause) {
      error.value = errorMessage(cause, 'Sign in failed. Try again.')
    }
  }

  return { email, password, busy, error, submit }
}
