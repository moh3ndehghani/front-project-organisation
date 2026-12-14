function responseError(error: unknown) {
  return error as { statusCode?: number; data?: { statusMessage?: string } } | undefined
}

export function httpStatus(error: unknown) {
  return responseError(error)?.statusCode
}

export function errorMessage(error: unknown, fallback: string) {
  return responseError(error)?.data?.statusMessage || fallback
}
