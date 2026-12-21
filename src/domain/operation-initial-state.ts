import { createContractNumberSuggestion } from './contract-number'
import { getCurrentLocalDateTimeValue } from './date-time'
import type { OperationDraft } from './operation'

const emptyOperation: OperationDraft = {
  contractNumber: '',
  contractDate: '',
  documentDateTime: '',
  signatureDateTime: '',
  clientName: '',
  clientCpf: '',
  clientGeneralRegistry: '',
  clientRegistryIssueDate: '',
  clientBirthDate: '',
  clientIssuer: '',
  clientNationality: '',
  clientProfession: '',
  clientBirthplaceState: '',
  clientSex: '',
  clientMaritalStatus: '',
  clientPhone: '',
  clientEmail: '',
  clientAddress: '',
  clientMotherName: '',
  clientFatherName: '',
  creditAmount: '',
  creditAmountInWords: '',
  firstInstallmentAmount: '',
  firstInstallmentDate: '',
  installmentAmount: '',
  monthlyDueDay: '',
  propertyType: '',
  correctionIndex: '',
  totalTermMonths: '',
  reserveFundPercentage: '',
  lifeInsurancePercentage: '',
  totalAdministrationFeePercentage: '',
  planCondition: '',
  completionEstimate: '',
  creditAnalysisStatus: '',
  entryAmount: '',
  serviceRemuneration: '',
  salePrice: '',
  salePriceInWords: '',
  sellerAmount: '',
  remainingBalance: '',
  possessionDate: '',
  deedDeadlineDays: '',
  refundDeadlineDays: '',
  companyRepresentativeName: '',
  companyRepresentativeCpf: '',
}

export function createInitialOperation(now = new Date()): OperationDraft {
  const dateTime = getCurrentLocalDateTimeValue(now)

  return {
    ...emptyOperation,
    contractNumber: createContractNumberSuggestion(now),
    documentDateTime: dateTime,
    signatureDateTime: dateTime,
  }
}
