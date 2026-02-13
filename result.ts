export type Result<T, E> =
  | { isSuccess: true; data: T }
  | { isSuccess: false; error: E }

export const Result = {
  ok<T>(data: T): Result<T, never> {
    return { isSuccess: true, data }
  },
  error<E>(error: E): Result<never, E> {
    return { isSuccess: false, error }
  },
}
