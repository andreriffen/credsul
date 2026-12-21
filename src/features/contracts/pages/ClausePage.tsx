import type { OperationDraft } from '../../../domain/operation'
import {
  contractClauses,
  contractOpening,
  finalDeclarations,
} from '../templates/contract-source'
import type {
  ClauseBlock,
  ContractClauseId,
} from '../templates/contract-content-model'
import { ContractText } from '../ContractText'
import { ContractPageFrame } from '../DocumentLayout'

interface ClausePageProps {
  operation: OperationDraft
  generatedAt: string
  pageNumber: number
  totalPages: number
  clauseIds: readonly ContractClauseId[]
  showSignatureLines: boolean
  includeOpening?: boolean
  includeFinalDeclarations?: boolean
}

export function ClausePage({
  operation,
  generatedAt,
  pageNumber,
  totalPages,
  clauseIds,
  showSignatureLines,
  includeOpening = false,
  includeFinalDeclarations = false,
}: ClausePageProps) {
  const clauses = clauseIds.map((id) => {
    const clause = contractClauses.find((item) => item.id === id)
    if (!clause) {
      throw new Error(`Contract clause ${id} is not defined.`)
    }
    return clause
  })

  return (
    <ContractPageFrame
      className="legal-contract-page"
      generatedAt={generatedAt}
      pageNumber={pageNumber}
      signatureDateTime={operation.signatureDateTime}
      showSignatureLines={showSignatureLines}
      totalPages={totalPages}
    >
      {includeOpening && (
        <section className="contract-opening">
          <ClauseBlocks blocks={contractOpening} operation={operation} />
        </section>
      )}

      {clauses.map((clause) => (
        <section className="clause-section" key={clause.id}>
          <h2 className="clause-title">{clause.title}</h2>
          <div className="clause-content">
            <ClauseBlocks blocks={clause.blocks} operation={operation} />
          </div>
        </section>
      ))}

      {includeFinalDeclarations && (
        <section className="clause-section final-declarations">
          <h2 className="clause-title">DECLARAÇÃO FINAL DAS PARTES</h2>
          <div className="clause-content">
            <ClauseBlocks blocks={finalDeclarations} operation={operation} />
          </div>
        </section>
      )}
    </ContractPageFrame>
  )
}

interface ClauseBlocksProps {
  blocks: readonly ClauseBlock[]
  operation: OperationDraft
}

function ClauseBlocks({ blocks, operation }: ClauseBlocksProps) {
  return (
    <>
      {blocks.map((block, index) => (
        <p className={`clause-block clause-${block.kind}`} key={`${block.marker}-${index}`}>
          {block.marker && <strong className="clause-marker">{block.marker} </strong>}
          <ContractText operation={operation} parts={block.content} />
        </p>
      ))}
    </>
  )
}
