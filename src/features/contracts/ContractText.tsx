import type { OperationDraft } from '../../domain/operation'
import type { ClausePart } from './templates/contract-content-model'
import { resolveClausePart } from './templates/contract-content-model'

interface ContractTextProps {
  parts: readonly ClausePart[]
  operation: OperationDraft
}

export function ContractText({ parts, operation }: ContractTextProps) {
  return (
    <>
      {parts.map((part, index) => (
        <span key={index}>{resolveClausePart(part, operation)}</span>
      ))}
    </>
  )
}
