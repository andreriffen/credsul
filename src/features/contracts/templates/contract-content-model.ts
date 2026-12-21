import type { OperationDraft, OperationField } from '../../../domain/operation'
import { formatCurrencyBRL } from '../../../domain/decimal-format'
import { formatDateForDisplay } from '../../../domain/date-time'

type InternalContractField =
  | 'sellerName'
  | 'sellerNationality'
  | 'sellerMaritalStatus'
  | 'sellerProfession'
  | 'sellerCpfCnpj'
  | 'sellerGeneralRegistry'
  | 'sellerAddress'
  | 'sellerRepresentative'
  | 'sellerPhone'
  | 'sellerEmail'
  | 'sellerSpouseName'
  | 'sellerSpouseCpf'

export type ContractField = OperationField | InternalContractField

export type ClausePart =
  | { kind: 'text'; value: string }
  | { kind: 'field'; field: ContractField; format?: 'currency' | 'date' }

export interface ClauseBlock {
  kind: 'paragraph' | 'list-item'
  marker: string
  content: readonly ClausePart[]
}

export type ContractClauseId =
  | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
  | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18
  | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27

export interface ContractClause {
  id: ContractClauseId
  title: string
  blocks: readonly ClauseBlock[]
}

export const text = (value: string): ClausePart => ({ kind: 'text', value })

export const field = (
  name: ContractField,
  format?: 'currency' | 'date',
): ClausePart => ({ kind: 'field', field: name, format })

export const paragraph = (
  marker: string,
  ...content: ClausePart[]
): ClauseBlock => ({
  kind: 'paragraph',
  marker,
  content,
})

export const listItem = (
  marker: string,
  ...content: ClausePart[]
): ClauseBlock => ({
  kind: 'list-item',
  marker: `${marker} —`,
  content,
})

const internalContractFields: readonly InternalContractField[] = [
  'sellerName',
  'sellerNationality',
  'sellerMaritalStatus',
  'sellerProfession',
  'sellerCpfCnpj',
  'sellerGeneralRegistry',
  'sellerAddress',
  'sellerRepresentative',
  'sellerPhone',
  'sellerEmail',
  'sellerSpouseName',
  'sellerSpouseCpf',
]

function isInternalContractField(
  value: ContractField,
): value is InternalContractField {
  return internalContractFields.some((fieldName) => fieldName === value)
}

export function resolveClausePart(
  part: ClausePart,
  operation: OperationDraft,
) {
  if (part.kind === 'text') {
    return part.value
  }
  if (isInternalContractField(part.field)) {
    return '—'
  }

  const rawValue = operation[part.field]
  if (part.format === 'currency') {
    return formatCurrencyBRL(rawValue)
  }
  const value = rawValue.trim() || '—'
  return part.format === 'date' ? formatDateForDisplay(value) : value
}
