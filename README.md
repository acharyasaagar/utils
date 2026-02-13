# Utils

Personal collection of reusable utilities that have been useful for me across projects

## Error Handling

**`unknownErrorToString(error: unknown): string`**

Converts unknown errors to strings, avoids `[object Object]`.

```typescript
try {
  // try something
} catch (error) {
  const message = unknownErrorToString(error);
}
```

## Result Type

**`Result<T, E>`**

A discriminated union type for functional error handling, avoiding exceptions.

```typescript
type Result<T, E> =
  | { isSuccess: true; data: T }
  | { isSuccess: false; error: E }
```

**Helper functions:**

- `Result.ok<T>(data: T): Result<T, never>` - Creates a successful result
- `Result.error<E>(error: E): Result<never, E>` - Creates an error result

**Example usage:**

```typescript
function divide(a: number, b: number): Result<number, string> {
  if (b === 0) {
    return Result.error("Cannot divide by zero");
  }
  return Result.ok(a / b);
}

const result = divide(10, 2);
if (result.isSuccess) {
  console.log(result.data); // 5
} else {
  console.log(result.error); // error message
}
```
