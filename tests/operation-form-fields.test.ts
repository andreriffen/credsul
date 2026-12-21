import assert from 'node:assert/strict'
import { test } from 'node:test'
import { OPERATION_FIELDS } from '../src/domain/operation'
import {
  contractNumberField,
  operationFieldGroups,
} from '../src/features/operations/operation-field-definitions'

const formFields = [
  contractNumberField.field,
  ...Object.values(operationFieldGroups).flatMap((group) =>
    group.map((definition) => definition.field),
  ),
]

test('form field definitions cover each editable operation field exactly once', () => {
  assert.equal(new Set(formFields).size, formFields.length)
  assert.deepEqual([...formFields].sort(), [...OPERATION_FIELDS].sort())
})
