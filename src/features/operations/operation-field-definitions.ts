import type { HTMLInputTypeAttribute } from 'react'
import type { OperationField } from '../../domain/operation'

export interface OperationFieldDefinition {
  field: OperationField
  label: string
  placeholder?: string
  type?: HTMLInputTypeAttribute
  autoComplete?: string
  inputMode?: 'decimal' | 'numeric' | 'text'
  step?: number | 'any'
  min?: number
  max?: number
  pattern?: string
  digitsOnly?: boolean
  wide?: boolean
}

const moneyInput = {
  type: 'number',
  inputMode: 'decimal',
  step: 0.01,
  min: 0,
} satisfies Pick<
  OperationFieldDefinition,
  'type' | 'inputMode' | 'step' | 'min'
>

const percentageInput = {
  ...moneyInput,
} satisfies Pick<
  OperationFieldDefinition,
  'type' | 'inputMode' | 'step' | 'min'
>

const integerInput = {
  type: 'number',
  inputMode: 'numeric',
  step: 1,
  min: 0,
} satisfies Pick<
  OperationFieldDefinition,
  'type' | 'inputMode' | 'step' | 'min'
>

const digitIdentifierInput = {
  inputMode: 'numeric',
  pattern: '[0-9]*',
  digitsOnly: true,
} satisfies Pick<
  OperationFieldDefinition,
  'inputMode' | 'pattern' | 'digitsOnly'
>

const phoneInput = {
  type: 'tel',
  autoComplete: 'tel',
  ...digitIdentifierInput,
} satisfies Pick<
  OperationFieldDefinition,
  'type' | 'autoComplete' | 'inputMode' | 'pattern' | 'digitsOnly'
>

export const contractNumberField: OperationFieldDefinition = {
  field: 'contractNumber',
  label: 'Número do contrato',
  placeholder: 'Ex.: CS-2026123456',
}

export const operationFieldGroups = {
  client: [
    { field: 'clientName', label: 'Nome / razão social', autoComplete: 'name' },
    { field: 'clientCpf', label: 'CPF / CNPJ', ...digitIdentifierInput },
    { field: 'clientGeneralRegistry', label: 'Registro geral' },
    { field: 'clientRegistryIssueDate', label: 'Data de expedição', type: 'date' },
    {
      field: 'clientBirthDate',
      label: 'Data de nascimento',
      type: 'date',
      autoComplete: 'bday',
    },
    { field: 'clientIssuer', label: 'Órgão emissor' },
    { field: 'clientNationality', label: 'Nacionalidade' },
    { field: 'clientProfession', label: 'Profissão' },
    { field: 'clientBirthplaceState', label: 'Naturalidade / UF' },
    { field: 'clientSex', label: 'Sexo' },
    { field: 'clientMaritalStatus', label: 'Estado civil' },
    { field: 'clientPhone', label: 'Telefone', ...phoneInput },
    { field: 'clientEmail', label: 'E-mail', type: 'email', autoComplete: 'email' },
    {
      field: 'clientAddress',
      label: 'Endereço',
      autoComplete: 'street-address',
      wide: true,
    },
    { field: 'clientMotherName', label: 'Nome da mãe', autoComplete: 'name' },
    { field: 'clientFatherName', label: 'Nome do pai', autoComplete: 'name' },
  ],
  plan: [
    { field: 'creditAmount', label: 'Valor do crédito (R$)', ...moneyInput },
    { field: 'creditAmountInWords', label: 'Valor do crédito por extenso', wide: true },
    { field: 'firstInstallmentAmount', label: 'Valor da 1ª parcela (R$)', ...moneyInput },
    { field: 'firstInstallmentDate', label: 'Data da 1ª parcela', type: 'date' },
    { field: 'installmentAmount', label: 'Demais parcelas (R$)', ...moneyInput },
    {
      field: 'monthlyDueDay',
      label: 'Dia de vencimento mensal',
      ...integerInput,
      min: 1,
      max: 31,
    },
    { field: 'propertyType', label: 'Tipo do bem' },
    { field: 'correctionIndex', label: 'Índice de correção' },
    { field: 'totalTermMonths', label: 'Prazo total (meses)', ...integerInput },
    { field: 'reserveFundPercentage', label: 'Fundo de reserva (%)', ...percentageInput },
    { field: 'lifeInsurancePercentage', label: 'Seguro prestamista (%)', ...percentageInput },
    {
      field: 'totalAdministrationFeePercentage',
      label: 'Taxa de administração total (%)',
      ...percentageInput,
    },
    { field: 'planCondition', label: 'Condição do plano' },
  ],
  summary: [
    {
      field: 'completionEstimate',
      label: 'Prazo estimado de conclusão',
      placeholder: 'Ex.: 30 a 45 dias',
    },
    {
      field: 'creditAnalysisStatus',
      label: 'Status da análise prévia de crédito',
      placeholder: 'Informe o status real da análise',
      wide: true,
    },
  ],
  conditions: [
    { field: 'contractDate', label: 'Data do contrato', type: 'date' },
    { field: 'entryAmount', label: 'Valor de entrada (R$)', ...moneyInput },
    { field: 'serviceRemuneration', label: 'Remuneração dos serviços (R$)', ...moneyInput },
    { field: 'salePrice', label: 'Preço total do imóvel (R$)', ...moneyInput },
    { field: 'salePriceInWords', label: 'Preço total por extenso', wide: true },
    { field: 'sellerAmount', label: 'Valor destinado ao vendedor (R$)', ...moneyInput },
    { field: 'remainingBalance', label: 'Saldo remanescente (R$)', ...moneyInput },
    { field: 'possessionDate', label: 'Data da posse', type: 'date' },
    { field: 'deedDeadlineDays', label: 'Prazo para escritura (dias)', ...integerInput },
    { field: 'refundDeadlineDays', label: 'Prazo para restituição (dias)', ...integerInput },
    {
      field: 'companyRepresentativeName',
      label: 'Representante legal da contratada',
      autoComplete: 'name',
    },
    {
      field: 'companyRepresentativeCpf',
      label: 'CPF do representante da contratada',
      ...digitIdentifierInput,
    },
  ],
  dates: [
    {
      field: 'documentDateTime',
      label: 'Data e hora do documento',
      type: 'datetime-local',
    },
    {
      field: 'signatureDateTime',
      label: 'Data e hora da assinatura',
      type: 'datetime-local',
    },
  ],
} satisfies Record<
  'client' | 'plan' | 'summary' | 'conditions' | 'dates',
  OperationFieldDefinition[]
>
