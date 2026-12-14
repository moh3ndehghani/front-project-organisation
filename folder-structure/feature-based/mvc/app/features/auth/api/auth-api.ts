import type { Credentials, UserInfo } from '~/features/auth/model/auth.model'

export function signIn(credentials: Credentials) {
  return $fetch('/api/login', { method: 'POST', body: credentials })
}

export function fetchUserInfo(request: typeof $fetch = $fetch) {
  return request<UserInfo>('/info')
}

export function signOut() {
  return $fetch('/api/logout', { method: 'POST' })
}
