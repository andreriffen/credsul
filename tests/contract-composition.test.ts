import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { test } from 'node:test'
import { createInitialOperation } from '../src/domain/operation-initial-state'
import { contractPages } from '../src/features/contracts/composition/contract-definition'
import {
  contractClauses,
  contractOpening,
  entryServices,
  entryDeclarationText,
  finalDeclarations,
  operationSummaryText,
} from '../src/features/contracts/templates/contract-source'
import { resolveClausePart } from '../src/features/contracts/templates/contract-content-model'
import type { ClausePart } from '../src/features/contracts/templates/contract-content-model'

test('contract page definitions preserve the source order', () => {
  assert.deepEqual(
    contractPages.map((page) => page.id),
    [
      'cover',
      'operation-summary',
      'services',
      'opening-clause-1',
      'clauses-2-3',
      'clause-4',
      'clause-5',
      'clause-6',
      'clause-7',
      'clauses-8-9',
      'clauses-10-11',
      'clauses-12-13',
      'clauses-14-16',
      'clauses-17-19',
      'clauses-20-21',
      'clauses-22-25',
      'clauses-26-27',
      'signatures',
    ],
  )
})

test('page roles explicitly describe cover, content, and signature pages', () => {
  assert.equal(contractPages[0]?.role, 'cover')
  assert.equal(contractPages.at(-1)?.role, 'signatures')
  assert.deepEqual(
    contractPages
      .filter((page) => page.showSignatureLines)
      .map((page) => page.id),
    [
      'services',
      'opening-clause-1',
      'clauses-2-3',
      'clause-4',
      'clause-5',
      'clause-6',
      'clause-7',
      'clauses-8-9',
      'clauses-10-11',
      'clauses-12-13',
      'clauses-14-16',
      'clauses-17-19',
      'clauses-20-21',
      'clauses-22-25',
      'clauses-26-27',
    ],
  )
})

test('each of the 27 approved clauses appears exactly once', () => {
  const clauseIds = contractPages
    .filter((page) => page.kind === 'clauses')
    .flatMap((page) => page.clauseIds)

  assert.deepEqual(
    clauseIds,
    Array.from({ length: 27 }, (_, index) => index + 1),
  )
  assert.equal(contractClauses.length, 27)
})

test('approved contract source text remains unchanged', () => {
  const blocks = [
    ...contractOpening,
    ...contractClauses.flatMap((clause) => [
      {
        kind: 'clause-title',
        marker: String(clause.id),
        content: [{ kind: 'text', value: clause.title }],
      },
      ...clause.blocks,
    ]),
    ...finalDeclarations,
  ]
  const canonicalParts = (parts: readonly ClausePart[]) =>
    parts.map((part) =>
      part.kind === 'text'
        ? { kind: part.kind, value: part.value }
        : { kind: part.kind, field: part.field, format: part.format },
    )
  const canonicalSource = {
    blocks: blocks.map((block) => ({
      kind: block.kind,
      marker: block.marker,
      content: canonicalParts(block.content),
    })),
    entryServices,
    operationSummaryText: {
      primaryObject: canonicalParts(operationSummaryText.primaryObject),
      contractorResponsibility: canonicalParts(
        operationSummaryText.contractorResponsibility,
      ),
    },
    entryDeclarationText: {
      title: entryDeclarationText.title,
      paragraphs: entryDeclarationText.paragraphs.map(canonicalParts),
    },
  }
  const fingerprint = createHash('sha256')
    .update(JSON.stringify(canonicalSource))
    .digest('hex')

  assert.equal(
    fingerprint,
    '9573595bd3e5aedddc1e184abaf36d5dbc0a9912b17e21109635958e2158a828',
  )
})

test('unfilled internal seller references remain blank placeholders', () => {
  const sellerNamePart = contractOpening
    .flatMap((block) => block.content)
    .find((part) => part.kind === 'field' && part.field === 'sellerName')
  assert.ok(sellerNamePart)

  const operation = createInitialOperation(new Date(2026, 0, 1))
  assert.equal(resolveClausePart(sellerNamePart, operation), '—')
})

test('dynamic legal fields are typed rather than unresolved template tokens', () => {
  const blocks = [
    ...contractOpening,
    ...finalDeclarations,
    ...contractClauses.flatMap((clause) => clause.blocks),
  ]

  const literalParts = blocks.flatMap((block) => block.content)
    .filter((part) => part.kind === 'text')

  assert.equal(
    literalParts.some((part) => part.value.includes('{{')),
    false,
  )
})
