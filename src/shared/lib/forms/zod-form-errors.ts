import type { ZodIssue, ZodType } from 'zod'

export type FormErrors = Record<string, string>

export function toZodFormErrors(issues: readonly ZodIssue[]): FormErrors {
  const errors: FormErrors = {}

  for (const issue of issues) {
    const path = issue.path.join('.') || 'form'

    if (!errors[path]) {
      errors[path] = issue.message
    }
  }

  return errors
}

export function validateWithSchema<TOutput>(
  schema: ZodType<TOutput>,
  payload: unknown
): FormErrors {
  const parsed = schema.safeParse(payload)
  return parsed.success ? {} : toZodFormErrors(parsed.error.issues)
}

export function hasFormErrors(errors: FormErrors): boolean {
  return Object.keys(errors).length > 0
}
