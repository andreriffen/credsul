import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  formatDateForDisplay,
  formatLocalDateTime,
  getCurrentLocalDateTimeValue,
} from '../src/domain/date-time'

test('local datetime inputs preserve the system local date and time', () => {
  const now = new Date(2026, 6, 9, 7, 5)
  const inputValue = getCurrentLocalDateTimeValue(now)

  assert.equal(inputValue, '2026-07-09T07:05')
  assert.equal(formatLocalDateTime(inputValue), '09/07/2026 07:05')
})

test('empty datetime values fall back to the supplied current time', () => {
  const now = new Date(2026, 6, 9, 7, 5)

  assert.equal(formatLocalDateTime('', now), '09/07/2026 07:05')
})

test('ISO date input values render in Brazilian day-month-year order', () => {
  assert.equal(formatDateForDisplay('1990-01-02'), '02/01/1990')
  assert.equal(formatDateForDisplay(''), '—')
})
