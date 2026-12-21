export function getCurrentLocalDateTimeValue(now: Date = new Date()) {
  const localDate = new Date(
    now.getTime() - now.getTimezoneOffset() * 60_000,
  )
  return localDate.toISOString().slice(0, 16)
}

export function formatLocalDateTime(
  value: string,
  fallback: Date = new Date(),
) {
  const dateTimeValue = value.trim() || getCurrentLocalDateTimeValue(fallback)
  const match =
    /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::\d{2})?$/.exec(dateTimeValue)

  if (!match) {
    throw new Error('Data e hora devem usar o formato local YYYY-MM-DDTHH:mm.')
  }

  const [, year, month, day, hour, minute] = match
  return `${day}/${month}/${year} ${hour}:${minute}`
}

export function formatDateForDisplay(value: string) {
  const dateValue = value.trim()
  if (!dateValue) {
    return '—'
  }

  const isoDate = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateValue)
  if (isoDate) {
    const [, year, month, day] = isoDate
    return `${day}/${month}/${year}`
  }

  return dateValue
}
