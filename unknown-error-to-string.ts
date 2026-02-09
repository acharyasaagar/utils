export function unknownErrorToString(
  error: unknown,
  defaultMessage = "Unknown error",
): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;

  if (typeof error === "object" && error !== null) {
    if ("message" in error) return unknownErrorToString(error.message);
    if ("error" in error) return unknownErrorToString(error.error);
    if ("detail" in error) return unknownErrorToString(error.detail);

    const stringified = String(error);
    if (stringified === "[object Object]") return defaultMessage;
    else return stringified;
  }

  return defaultMessage;
}
