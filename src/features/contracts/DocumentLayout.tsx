import type { ReactNode } from 'react'
import { formatLocalDateTime } from '../../domain/date-time'
import { DocumentFooter, DocumentHeader } from './DocumentChrome'

interface DocumentTitleProps {
  contractNumber: string
}

export function DocumentTitle({ contractNumber }: DocumentTitleProps) {
  return (
    <h1 className="contract-title">
      CONTRATO DE IDENTIFICAÇÃO Nº {contractNumber.trim() || '—'}
    </h1>
  )
}

interface SectionHeaderProps {
  title: string
  number?: string
}

export function SectionHeader({ title, number }: SectionHeaderProps) {
  return (
    <h2 className="contract-section-header">
      {number ? `${number}. ` : ''}
      {title}
    </h2>
  )
}

interface ContractPageFrameProps {
  children: ReactNode
  generatedAt: string
  signatureDateTime: string
  pageNumber: number
  totalPages: number
  showSignatureLines?: boolean
  className?: string
}

export function ContractPageFrame({
  children,
  generatedAt,
  signatureDateTime,
  pageNumber,
  totalPages,
  showSignatureLines = false,
  className = '',
}: ContractPageFrameProps) {
  return (
    <article
      className={`contract-page ${showSignatureLines ? 'has-signature-lines' : ''} ${className}`}
      lang="pt-BR"
    >
      <DocumentHeader className="screen-document-header" />
      <div className="contract-header-rule screen-document-header" />
      <div className="document-content">{children}</div>
      {showSignatureLines && (
        <DocumentSignatureArea signatureDateTime={signatureDateTime} />
      )}
      <DocumentFooter
        generatedAt={generatedAt}
        pageNumber={pageNumber}
        totalPages={totalPages}
      />
    </article>
  )
}

function DocumentSignatureArea({
  signatureDateTime,
}: {
  signatureDateTime: string
}) {
  return (
    <div className="document-signature-area">
      <div className="document-signature-lines">
        <div>
          <span aria-hidden="true" />
          <strong>ASSINATURA DO REPRESENTANTE</strong>
        </div>
        <div>
          <span aria-hidden="true" />
          <strong>ASSINATURA DO CONTRATANTE</strong>
        </div>
      </div>
      <span className="document-signature-date">
        Data: {formatLocalDateTime(signatureDateTime)}
      </span>
    </div>
  )
}
