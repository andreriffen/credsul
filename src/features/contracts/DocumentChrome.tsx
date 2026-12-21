import { companyProfile } from '../../domain/company'

interface DocumentHeaderProps {
  className?: string
}

export function DocumentHeader({ className = '' }: DocumentHeaderProps) {
  return (
    <header className={`contract-header ${className}`}>
      <img
        alt={companyProfile.logoAlt}
        className="contract-logo-image"
        src={companyProfile.logoSrc}
      />
      <div className="contract-company-identity">
        <strong>{companyProfile.legalName}</strong>
        <span>CNPJ: {companyProfile.cnpj}</span>
      </div>
    </header>
  )
}

interface DocumentFooterProps {
  generatedAt: string
  pageNumber: number
  totalPages: number
}

export function DocumentFooter({
  generatedAt,
  pageNumber,
  totalPages,
}: DocumentFooterProps) {
  return (
    <footer className="contract-footer screen-document-footer">
      <div className="footer-company">
        <span>
          <strong>{companyProfile.legalName}</strong>
          {' | '}CNPJ: {companyProfile.cnpj}
          {' | '}{companyProfile.institutionalEmail}
        </span>
      </div>
      <img
        alt=""
        className="footer-logo-image"
        src={companyProfile.logoSrc}
      />
      <time className="footer-generated">
        {generatedAt} — Pág. {pageNumber}/{totalPages}
      </time>
    </footer>
  )
}
