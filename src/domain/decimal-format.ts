interface DecimalParts {
  sign: string
  integer: string
  fraction: string
}

function parseDecimal(value: string): DecimalParts | null {
  const normalized = value.trim().replace(',', '.')
  const match = /^(-?)(\d*)(?:\.(\d*))?(?:e([+-]?\d+))?$/i.exec(normalized)
  if (!match || !(match[2] || match[3])) {
    return null
  }

  const exponent = Number(match[4] ?? '0')
  if (!Number.isSafeInteger(exponent) || Math.abs(exponent) > 1000) {
    return null
  }

  const integer = match[2] || '0'
  const fraction = match[3] ?? ''
  const digits = integer + fraction
  const decimalPosition = integer.length + exponent
  const expandedInteger =
    decimalPosition <= 0
      ? '0'
      : decimalPosition >= digits.length
        ? digits + '0'.repeat(decimalPosition - digits.length)
        : digits.slice(0, decimalPosition)
  const expandedFraction =
    decimalPosition <= 0
      ? '0'.repeat(-decimalPosition) + digits
      : decimalPosition >= digits.length
        ? ''
        : digits.slice(decimalPosition)

  return {
    sign: match[1],
    integer: expandedInteger.replace(/^0+(?=\d)/, ''),
    fraction: expandedFraction,
  }
}

function groupThousands(integer: string) {
  return integer.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

export function formatCurrencyBRL(value: string) {
  if (!value.trim()) {
    return '—'
  }

  const parts = parseDecimal(value)
  if (!parts || parts.fraction.length > 2) {
    return '—'
  }

  return `R$ ${parts.sign}${groupThousands(parts.integer)},${parts.fraction.padEnd(2, '0')}`
}

export function formatPercentage(value: string) {
  if (!value.trim()) {
    return '—'
  }

  const parts = parseDecimal(value)
  if (!parts) {
    return '—'
  }

  const fraction = parts.fraction.replace(/0+$/, '')
  const decimal = fraction ? `,${fraction}` : ''
  return `${parts.sign}${groupThousands(parts.integer)}${decimal}%`
}
