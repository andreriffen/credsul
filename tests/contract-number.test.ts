import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createContractNumberSuggestion } from '../src/domain/contract-number'

test('contract number suggestion includes the current year and six random digits', () => {
  const now = new Date(2026, 11, 21)
  const suggestion = createContractNumberSuggestion(now)

  assert.match(suggestion, /^CS-2026\d{6}$/)
})
