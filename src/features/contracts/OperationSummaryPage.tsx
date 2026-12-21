import { companyProfile } from '../../domain/company'
import { formatCurrencyBRL, formatPercentage } from '../../domain/decimal-format'
import { formatDateForDisplay } from '../../domain/date-time'
import type { OperationDraft } from '../../domain/operation'
import { ContractText } from './ContractText'
import {
  ContractPageFrame,
  DocumentTitle,
  SectionHeader,
} from './DocumentLayout'
import {
  FiveColumnTable,
  FullWidthTable,
  TwoColumnTable,
} from './ContractTables'
import { operationSummaryText } from './templates/contract-source'

interface OperationSummaryPageProps {
  operation: OperationDraft
  generatedAt: string
  pageNumber: number
  totalPages: number
  showSignatureLines: boolean
}

function cell(label: string, value: string) {
  return { label, value }
}

export function OperationSummaryPage({
  operation,
  generatedAt,
  pageNumber,
  totalPages,
  showSignatureLines,
}: OperationSummaryPageProps) {
  const administratorRows = [
    [
      cell('RAZÃO SOCIAL', companyProfile.legalName),
      cell('CNPJ', companyProfile.cnpj),
    ],
    [
      cell('ENDEREÇO', companyProfile.address),
      cell('CIDADE', companyProfile.city),
    ],
    [
      cell('ESTADO', companyProfile.state),
      cell('CEP', companyProfile.postalCode),
    ],
  ] as const

  const clientRows = [
    [
      cell('NOME / RAZÃO SOCIAL', operation.clientName),
      cell('CPF / CNPJ', operation.clientCpf),
    ],
    [
      cell('REGISTRO GERAL', operation.clientGeneralRegistry),
      cell('DATA DE EXPEDIÇÃO', formatDateForDisplay(operation.clientRegistryIssueDate)),
    ],
    [
      cell('DATA DE NASCIMENTO', formatDateForDisplay(operation.clientBirthDate)),
      cell('ÓRGÃO EMISSOR', operation.clientIssuer),
    ],
    [
      cell('NACIONALIDADE', operation.clientNationality),
      cell('NATURALIDADE / UF', operation.clientBirthplaceState),
    ],
    [
      cell('SEXO', operation.clientSex),
      cell('ESTADO CIVIL', operation.clientMaritalStatus),
    ],
    [
      cell('TELEFONE', operation.clientPhone),
      cell('E-MAIL', operation.clientEmail),
    ],
  ] as const

  const planRows = [
    [
      cell('VALOR DO CRÉDITO', formatCurrencyBRL(operation.creditAmount)),
      cell('VALOR 1ª PARCELA', formatCurrencyBRL(operation.firstInstallmentAmount)),
      cell('DEMAIS PARCELAS', formatCurrencyBRL(operation.installmentAmount)),
      cell('TIPO DO BEM', operation.propertyType),
      cell('ÍNDICE CORREÇÃO', operation.correctionIndex),
    ],
    [
      cell(
        'PRAZO TOTAL',
        operation.totalTermMonths.trim()
          ? `${operation.totalTermMonths} MESES`
          : '—',
      ),
      cell('FUNDO DE RESERVA', formatPercentage(operation.reserveFundPercentage)),
      cell('SEGURO PRESTAMISTA', formatPercentage(operation.lifeInsurancePercentage)),
      cell('TX. ADM. TOTAL', formatPercentage(operation.totalAdministrationFeePercentage)),
      cell('CONDIÇÃO', operation.planCondition),
    ],
  ] as const

  const summaryRows = [
    {
      label: 'PRAZO ESTIMADO PARA CONCLUSÃO DAS ETAPAS',
      content: operation.completionEstimate.trim() || '—',
    },
    {
      label: 'ANÁLISE PRÉVIA DE CRÉDITO',
      content: operation.creditAnalysisStatus.trim() || '—',
    },
    {
      label: 'OBJETO PRINCIPAL',
      content: (
        <ContractText
          operation={operation}
          parts={operationSummaryText.primaryObject}
        />
      ),
    },
    {
      label: 'RESPONSABILIDADE DA CONTRATADA',
      content: (
        <ContractText
          operation={operation}
          parts={operationSummaryText.contractorResponsibility}
        />
      ),
    },
  ]

  return (
    <ContractPageFrame
      className="operation-summary-page"
      generatedAt={generatedAt}
      pageNumber={pageNumber}
      signatureDateTime={operation.signatureDateTime}
      showSignatureLines={showSignatureLines}
      totalPages={totalPages}
    >
      <DocumentTitle contractNumber={operation.contractNumber} />

      <section className="contract-section">
        <SectionHeader title="Dados da Administradora" />
        <TwoColumnTable
          ariaLabel="Dados da administradora"
          rows={administratorRows}
        />
      </section>

      <section className="contract-section">
        <SectionHeader title="Dados do Cliente" number="2" />
        <TwoColumnTable ariaLabel="Dados do cliente" rows={clientRows} />
        <FullWidthTable
          ariaLabel="Endereço e filiação do cliente"
          rows={[
            {
              label: 'ENDEREÇO',
              content: operation.clientAddress.trim() || '—',
            },
            {
              label: 'FILIAÇÃO',
              content: (
                <>
                  Mãe: {operation.clientMotherName.trim() || '—'} | Pai:{' '}
                  {operation.clientFatherName.trim() || '—'}
                </>
              ),
            },
          ]}
        />
      </section>

      <section className="contract-section">
        <SectionHeader
          title="Características do Plano Contratado"
          number="3"
        />
        <FiveColumnTable
          ariaLabel="Características do plano contratado"
          rows={planRows}
        />
      </section>

      <section className="contract-section">
        <SectionHeader title="Resumo da Operação" />
        <FullWidthTable
          ariaLabel="Resumo da operação"
          rows={summaryRows}
        />
      </section>
    </ContractPageFrame>
  )
}
