import { useRef, useState } from 'react'
import { formatLocalDateTime } from '../../domain/date-time'
import type { OperationDraft } from '../../domain/operation'
import {
  ContractDocument,
  ContractPageRenderer,
} from './composition/ContractDocument'
import { contractPages } from './composition/contract-definition'
import { useContractExport } from './useContractExport'

interface ContractPreviewProps {
  operation: OperationDraft
  validateForm: () => boolean
}

const usesBrowserPdf = import.meta.env.VITE_AUTH_MODE === 'demo'

export function ContractPreview({ operation, validateForm }: ContractPreviewProps) {
  const pageRef = useRef<HTMLDivElement>(null)
  const exportDocumentRef = useRef<HTMLDivElement>(null)
  const [selectedPageIndex, setSelectedPageIndex] = useState(1)
  const {
    downloadPdf,
    downloadPng,
    exportError,
    canExportPdf,
    isExportingPdf,
    isExportingPng,
  } = useContractExport({
    operation,
    pageRef,
    exportDocumentRef,
    selectedPageIndex,
    validateForm,
  })
  const generatedAt = formatLocalDateTime(operation.documentDateTime)
  const selectedPage = contractPages[selectedPageIndex]

  if (!selectedPage) {
    throw new Error(`Preview page ${selectedPageIndex + 1} is not defined.`)
  }

  return (
    <section className="preview-card no-print" aria-labelledby="preview-title">
      <div className="preview-header">
        <div>
          <h2 id="preview-title">Pré-visualização</h2>
          <span className="preview-subtitle">
            Documento A4 · {contractPages.length} páginas-modelo
          </span>
        </div>
        <div className="preview-actions">
          <button
            className="download-button secondary-button"
            disabled={isExportingPng}
            onClick={downloadPng}
            type="button"
          >
            {isExportingPng
              ? 'Gerando…'
              : `Baixar PNG · pág. ${selectedPageIndex + 1}`}
          </button>
          <button
            className={`download-button${canExportPdf ? '' : ' pdf-unavailable'}`}
            disabled={!canExportPdf || isExportingPdf}
            onClick={downloadPdf}
            type="button"
            title={
              canExportPdf
                ? undefined
                : 'A exportação PDF requer o serviço de geração do servidor.'
            }
          >
            {!canExportPdf
              ? 'PDF requer servidor'
              : isExportingPdf
                ? 'Gerando…'
                : 'Baixar PDF'}
          </button>
        </div>
      </div>

      <label className="preview-page-picker">
        Pré-visualizar página
        <select
          onChange={(event) => setSelectedPageIndex(Number(event.target.value))}
          value={selectedPageIndex}
        >
          {contractPages.map((page, index) => (
            <option key={page.id} value={index}>
              {String(index + 1).padStart(2, '0')} · {page.title}
            </option>
          ))}
        </select>
      </label>

      <div className="preview-navigation" aria-label="Navegação da prévia">
        <button
          aria-label="Página anterior"
          className="download-button secondary-button"
          disabled={selectedPageIndex === 0}
          onClick={() => setSelectedPageIndex((index) => Math.max(0, index - 1))}
          type="button"
        >
          ← Voltar
        </button>
        <button
          aria-label="Próxima página"
          className="download-button secondary-button"
          disabled={selectedPageIndex === contractPages.length - 1}
          onClick={() =>
            setSelectedPageIndex((index) =>
              Math.min(contractPages.length - 1, index + 1),
            )
          }
          type="button"
        >
          Avançar →
        </button>
      </div>

      <div className="document-capture" ref={pageRef}>
        <ContractPageRenderer
          definition={selectedPage}
          generatedAt={generatedAt}
          operation={operation}
          pageNumber={selectedPageIndex + 1}
          totalPages={contractPages.length}
        />
      </div>

      {usesBrowserPdf && (
        <div
          aria-hidden="true"
          className="pdf-export-capture"
          ref={exportDocumentRef}
        >
          <ContractDocument
            generatedAt={generatedAt}
            operation={operation}
          />
        </div>
      )}

      {exportError && (
        <p className="export-error" role="alert">
          {exportError}
        </p>
      )}
      <p className="preview-caption">
        O PNG baixa a página selecionada.{' '}
        {canExportPdf
          ? usesBrowserPdf
            ? 'O PDF é montado no navegador com todas as páginas do contrato.'
            : 'O PDF reúne o documento completo e calcula a paginação final.'
          : 'A exportação PDF requer um serviço de geração configurado.'}{' '}
        Os dados não são salvos no aplicativo.
      </p>
    </section>
  )
}
