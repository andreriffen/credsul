import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  formatCurrencyBRL,
  formatPercentage,
} from '../src/domain/decimal-format'

test('currency formatting keeps decimal precision and applies Brazilian separators', () => {
  assert.equal(formatCurrencyBRL('380000.00'), 'R$ 380.000,00')
  assert.equal(formatCurrencyBRL('1234.5'), 'R$ 1.234,50')
  assert.equal(formatCurrencyBRL('1e3'), 'R$ 1.000,00')
  assert.equal(formatCurrencyBRL(''), '—')
  assert.equal(formatCurrencyBRL('texto'), '—')
})

test('percentage formatting stays distinct from currency and trims insignificant zeros', () => {
  assert.equal(formatPercentage('2.0'), '2%')
  assert.equal(formatPercentage('0.5'), '0,5%')
  assert.equal(formatPercentage('34'), '34%')
  assert.equal(formatPercentage(''), '—')
})
