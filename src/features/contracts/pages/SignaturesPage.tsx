import { companyProfile } from '../../../domain/company'
import type { OperationDraft } from '../../../domain/operation'
import { ContractPageFrame } from '../DocumentLayout'

interface SignaturesPageProps {
  operation: OperationDraft
  generatedAt: string
  pageNumber: number
  totalPages: number
}

export function SignaturesPage({
  operation,
  generatedAt,
  pageNumber,
  totalPages,
}: SignaturesPageProps) {
  return (
    <ContractPageFrame
      className="signatures-page"
      generatedAt={generatedAt}
      pageNumber={pageNumber}
      signatureDateTime={operation.signatureDateTime}
      totalPages={totalPages}
    >
      <h1 className="signatures-title">ASSINATURAS</h1>

      <section className="signature-card">
        <h2>CONTRATADA</h2>
        <strong className="signature-party">
          {companyProfile.legalName} | CNPJ: {companyProfile.cnpj}
        </strong>
        <SignatureField label="Representante legal" value={operation.companyRepresentativeName} />
        <SignatureField label="CPF" value={operation.companyRepresentativeCpf} />
        <SignatureField label="Assinatura" />
      </section>

      <section className="signature-card">
        <h2>CONTRATANTE</h2>
        <strong className="signature-party signature-party-client">
          {operation.clientName.trim() || '—'} | CPF: {operation.clientCpf.trim() || '—'}
        </strong>
        <SignatureField label="Assinatura" />
      </section>

      <section className="signature-card witness-card">
        <h2>TESTEMUNHAS</h2>
        <div className="witness-grid">
          <WitnessFields title="TESTEMUNHA 01" />
          <WitnessFields title="TESTEMUNHA 02" />
        </div>
      </section>

      <section className="service-evaluation">
        <header>
          <strong>AVALIAÇÃO DE ATENDIMENTO</strong>
          <strong>Nº: {operation.contractNumber.trim() || '—'}</strong>
        </header>
        <p>
          Avaliando de 0 a 10 o atendimento do seu consultor(a), descreva sua
          experiência.
        </p>
        <p>QUAL SUA NOTA (0 a 10): ____________________</p>
        <strong>DESCREVA SEU ATENDIMENTO:</strong>
        <div className="evaluation-lines" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </section>
    </ContractPageFrame>
  )
}

interface SignatureFieldProps {
  label: string
  value?: string
}

function SignatureField({ label, value = '' }: SignatureFieldProps) {
  return (
    <div className="signature-field">
      {value.trim() && <span>{value}</span>}
      <label>{label}</label>
      <i aria-hidden="true" />
    </div>
  )
}

interface WitnessFieldsProps {
  title: string
}

function WitnessFields({ title }: WitnessFieldsProps) {
  return (
    <div>
      <strong>{title}</strong>
      <SignatureField label="Nome" />
      <SignatureField label="CPF" />
      <SignatureField label="Assinatura" />
    </div>
  )
}
