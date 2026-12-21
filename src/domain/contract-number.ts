export function createContractNumberSuggestion(now: Date = new Date()) {
  const randomValue = new Uint32Array(1)
  globalThis.crypto.getRandomValues(randomValue)
  const suffix = String((randomValue[0] ?? 0) % 1_000_000).padStart(6, '0')

  return `CS-${now.getFullYear()}${suffix}`
}
