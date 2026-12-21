import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { OperationDraft } from '../src/domain/operation'
import { isOperationDraft } from '../src/domain/operation-validation'

const completeOperation: OperationDraft = {
  contractNumber: 'CS-2026-0001',
  contractDate: '',
  documentDateTime: '',
  signatureDateTime: '',
  clientName: 'Cliente Exemplo',
  clientCpf: '1234',
  clientGeneralRegistry: 'RG-0000',
  clientRegistryIssueDate: '2020-01-01',
  clientBirthDate: '1990-01-01',
  clientIssuer: 'SSP',
  clientNationality: 'Brasileira',
  clientProfession: '',
  clientBirthplaceState: 'Cidade/UF',
  clientSex: 'Não informado',
  clientMaritalStatus: 'Não informado',
  clientPhone: '00123456789',
  clientEmail: 'cliente@example.test',
  clientAddress: 'Rua Exemplo, 100',
  clientMotherName: 'Mãe Exemplo',
  clientFatherName: 'Pai Exemplo',
  creditAmount: '100000.00',
  creditAmountInWords: '',
  firstInstallmentAmount: '1000.00',
  firstInstallmentDate: '',
  installmentAmount: '900.00',
  monthlyDueDay: '',
  propertyType: 'Imobiliário',
  correctionIndex: 'INCC',
  totalTermMonths: '120',
  reserveFundPercentage: '2',
  lifeInsurancePercentage: '0.5',
  totalAdministrationFeePercentage: '20',
  planCondition: 'Ativo',
  completionEstimate: '30 a 45 dias',
  creditAnalysisStatus: 'Pendente',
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

test('all operation fields may be blank', () => {
  const emptyOperation = Object.fromEntries(
    Object.keys(completeOperation).map((field) => [field, '']),
  )

  assert.equal(isOperationDraft(emptyOperation), true)
})

test('partially completed operation data is valid', () => {
  assert.equal(isOperationDraft(completeOperation), true)
})

test('malformed operation payloads are rejected', () => {
  assert.equal(isOperationDraft({ contractNumber: 'CS-1' }), false)
  assert.equal(isOperationDraft(null), false)
  assert.equal(isOperationDraft({ ...completeOperation, sellerName: 'Ignored' }), false)
})
