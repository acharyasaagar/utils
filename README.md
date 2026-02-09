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
