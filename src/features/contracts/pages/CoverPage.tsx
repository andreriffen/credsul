import { companyProfile } from '../../../domain/company'

interface CoverPageProps {
  logoSrc: string
}

export function CoverPage({
  logoSrc,
}: CoverPageProps) {
  return (
    <article className="contract-page cover-page" lang="pt-BR">
      <div aria-hidden="true" className="cover-top-bands">
        <span />
        <span />
      </div>
      <div className="cover-brand">
        <img
          alt={companyProfile.logoAlt}
          className="cover-logo"
          src={logoSrc}
        />
      </div>

      <footer aria-label="Linha institucional" className="cover-footer" />
    </article>
  )
}
