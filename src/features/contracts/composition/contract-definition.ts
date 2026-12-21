import type { ContractClauseId } from '../templates/contract-content-model'

export type ContractTemplateId =
  | 'cover'
  | 'operation-summary'
  | 'services'
  | 'signatures'

export type ContractPageRole = 'cover' | 'content' | 'signatures'

export interface TemplatePageDefinition {
  id: string
  title: string
  kind: 'template'
  templateId: ContractTemplateId
  role: ContractPageRole
  showSignatureLines?: boolean
}

export interface ClausePageDefinition {
  id: string
  title: string
  kind: 'clauses'
  clauseIds: readonly ContractClauseId[]
  role: 'content'
  showSignatureLines: true
  includeOpening?: boolean
  includeFinalDeclarations?: boolean
}

export type ContractPageDefinition =
  | TemplatePageDefinition
  | ClausePageDefinition

const template = (
  id: string,
  title: string,
  templateId: ContractTemplateId,
  role: ContractPageRole,
  showSignatureLines = false,
): TemplatePageDefinition => ({
  id,
  title,
  kind: 'template',
  templateId,
  role,
  showSignatureLines,
})

const clauses = (
  id: string,
  title: string,
  clauseIds: readonly ContractClauseId[],
  options: Pick<
    ClausePageDefinition,
    'includeOpening' | 'includeFinalDeclarations'
  > = {},
): ClausePageDefinition => ({
  id,
  title,
  kind: 'clauses',
  clauseIds,
  role: 'content',
  showSignatureLines: true,
  ...options,
})

export const contractPages = [
  template('cover', 'Capa', 'cover', 'cover'),
  template('operation-summary', 'Identificação e resumo', 'operation-summary', 'content'),
  template('services', 'Serviços e atividades', 'services', 'content', true),
  clauses('opening-clause-1', 'Abertura e cláusula 1', [1], {
    includeOpening: true,
  }),
  clauses('clauses-2-3', 'Cláusulas 2 e 3', [2, 3]),
  clauses('clause-4', 'Cláusula 4', [4]),
  clauses('clause-5', 'Cláusula 5', [5]),
  clauses('clause-6', 'Cláusula 6', [6]),
  clauses('clause-7', 'Cláusula 7', [7]),
  clauses('clauses-8-9', 'Cláusulas 8 e 9', [8, 9]),
  clauses('clauses-10-11', 'Cláusulas 10 e 11', [10, 11]),
  clauses('clauses-12-13', 'Cláusulas 12 e 13', [12, 13]),
  clauses('clauses-14-16', 'Cláusulas 14 a 16', [14, 15, 16]),
  clauses('clauses-17-19', 'Cláusulas 17 a 19', [17, 18, 19]),
  clauses('clauses-20-21', 'Cláusulas 20 e 21', [20, 21]),
  clauses('clauses-22-25', 'Cláusulas 22 a 25', [22, 23, 24, 25]),
  clauses('clauses-26-27', 'Cláusulas 26 e 27', [26, 27], {
    includeFinalDeclarations: true,
  }),
  template('signatures', 'Assinaturas e avaliação', 'signatures', 'signatures'),
] as const satisfies readonly ContractPageDefinition[]
