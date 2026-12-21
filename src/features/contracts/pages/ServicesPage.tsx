import type { OperationDraft } from '../../../domain/operation'
import { formatCurrencyBRL } from '../../../domain/decimal-format'
import { ContractText } from '../ContractText'
import { ContractPageFrame, SectionHeader } from '../DocumentLayout'
import {
  entryDeclarationText,
  entryServices,
} from '../templates/contract-source'

interface ServicesPageProps {
  operation: OperationDraft
  generatedAt: string
  pageNumber: number
  totalPages: number
  showSignatureLines: boolean
}

export function ServicesPage({
  operation,
  generatedAt,
  pageNumber,
  totalPages,
  showSignatureLines,
}: ServicesPageProps) {
  return (
    <ContractPageFrame
      className="services-page"
      generatedAt={generatedAt}
      pageNumber={pageNumber}
      signatureDateTime={operation.signatureDateTime}
      showSignatureLines={showSignatureLines}
      totalPages={totalPages}
    >
      <section className="contract-section">
        <SectionHeader
          title={`Serviços e Atividades Incluídos na Entrada de ${formatCurrencyBRL(operation.entryAmount)}`}
        />
        <div className="services-list">
          {entryServices.map((service) => (
            <p key={service}>{service}</p>
          ))}
        </div>
      </section>

      <section className="entry-declaration">
        <p>
          <strong>{entryDeclarationText.title}</strong>{' '}
          <ContractText
            operation={operation}
            parts={entryDeclarationText.paragraphs[0]}
          />
        </p>
        <p>
          <ContractText
            operation={operation}
            parts={entryDeclarationText.paragraphs[1]}
          />
        </p>
      </section>

    </ContractPageFrame>
  )
}
