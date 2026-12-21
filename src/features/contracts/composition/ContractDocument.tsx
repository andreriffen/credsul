import type { OperationDraft } from '../../../domain/operation'
import { companyProfile } from '../../../domain/company'
import { ClausePage } from '../pages/ClausePage'
import { CoverPage } from '../pages/CoverPage'
import { ServicesPage } from '../pages/ServicesPage'
import { SignaturesPage } from '../pages/SignaturesPage'
import { OperationSummaryPage } from '../OperationSummaryPage'
import { contractPages } from './contract-definition'
import type { ContractPageDefinition } from './contract-definition'

interface ContractDocumentProps {
  operation: OperationDraft
  generatedAt: string
  logoSrc?: string
}

interface ContractPageRendererProps extends ContractDocumentProps {
  definition: ContractPageDefinition
  pageNumber: number
  totalPages: number
}

export function ContractDocument({
  operation,
  generatedAt,
  logoSrc = companyProfile.logoSrc,
}: ContractDocumentProps) {
  const totalPages = contractPages.length

  return (
    <main className="contract-document">
      {contractPages.map((definition, index) => (
        <ContractPageRenderer
          definition={definition}
          generatedAt={generatedAt}
          key={definition.id}
          logoSrc={logoSrc}
          operation={operation}
          pageNumber={index + 1}
          totalPages={totalPages}
        />
      ))}
    </main>
  )
}

export function ContractPageRenderer({
  definition,
  operation,
  generatedAt,
  logoSrc = companyProfile.logoSrc,
  pageNumber,
  totalPages,
}: ContractPageRendererProps) {
  if (definition.kind === 'clauses') {
    return (
      <ClausePage
        clauseIds={definition.clauseIds}
        generatedAt={generatedAt}
        includeFinalDeclarations={definition.includeFinalDeclarations}
        includeOpening={definition.includeOpening}
        operation={operation}
        pageNumber={pageNumber}
        showSignatureLines={definition.showSignatureLines}
        totalPages={totalPages}
      />
    )
  }

  switch (definition.templateId) {
    case 'cover':
      return (
        <CoverPage
          logoSrc={logoSrc}
        />
      )
    case 'operation-summary':
      return (
        <OperationSummaryPage
          generatedAt={generatedAt}
          operation={operation}
          pageNumber={pageNumber}
          showSignatureLines={definition.showSignatureLines ?? false}
          totalPages={totalPages}
        />
      )
    case 'services':
      return (
        <ServicesPage
          generatedAt={generatedAt}
          operation={operation}
          pageNumber={pageNumber}
          showSignatureLines={definition.showSignatureLines ?? false}
          totalPages={totalPages}
        />
      )
    case 'signatures':
      return (
        <SignaturesPage
          generatedAt={generatedAt}
          operation={operation}
          pageNumber={pageNumber}
          totalPages={totalPages}
        />
      )
  }
}
