import { OPERATION_FIELDS } from './operation'
import type { OperationDraft } from './operation'

const allowedFields = new Set<string>(OPERATION_FIELDS)

export function isOperationDraft(value: unknown): value is OperationDraft {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  if (Object.keys(value).some((field) => !allowedFields.has(field))) {
    return false
  }

  return OPERATION_FIELDS.every(
    (field) =>
      Object.hasOwn(value, field) &&
      typeof Reflect.get(value, field) === 'string',
  )
}
