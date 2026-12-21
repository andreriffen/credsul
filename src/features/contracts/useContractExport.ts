import { useState } from 'react'
import type { RefObject } from 'react'
import type { OperationDraft } from '../../domain/operation'

interface UseContractExportOptions {
  operation: OperationDraft
  pageRef: RefObject<HTMLDivElement | null>
  selectedPageIndex: number
  validateForm: () => boolean
}

const configuredPdfApiUrl = import.meta.env.VITE_PDF_API_URL?.trim() ?? ''
const pdfApiUrl = configuredPdfApiUrl || '/api/contracts/pdf'
const canExportPdf = import.meta.env.DEV || configuredPdfApiUrl.length > 0

function downloadBlob(blob: Blob, filename: string) {
  const fileUrl = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = fileUrl
  link.download = filename
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(fileUrl), 1000)
}

function safeFilename(value: string) {
  return value.trim().replaceAll(/[^a-zA-Z0-9_-]+/g, '-') || 'operacao'
}

export function useContractExport({
  operation,
  pageRef,
  selectedPageIndex,
  validateForm,
}: UseContractExportOptions) {
  const [isExportingPng, setIsExportingPng] = useState(false)
  const [isExportingPdf, setIsExportingPdf] = useState(false)
  const [exportError, setExportError] = useState('')

  async function downloadPng() {
    if (!validateForm()) {
      return
    }

    const page = pageRef.current
    if (!page) {
      setExportError('A pré-visualização ainda não está disponível.')
      return
    }

    setIsExportingPng(true)
    setExportError('')

    try {
      const { toBlob } = await import('html-to-image')
      const pixelRatio = Math.max(1, 1588 / page.clientWidth)
      const image = await toBlob(page, {
        backgroundColor: '#ffffff',
        pixelRatio,
      })

      if (!image) {
        throw new Error('A renderização não retornou uma imagem.')
      }

      downloadBlob(
        image,
        `previa-credsul-pagina-${selectedPageIndex + 1}-${safeFilename(operation.contractNumber)}.png`,
      )
    } catch (error) {
      console.error('Falha ao exportar a pré-visualização PNG.', error)
      setExportError(
        'Não foi possível gerar a imagem. Tente novamente ou revise os dados.',
      )
    } finally {
      setIsExportingPng(false)
    }
  }

  async function downloadPdf() {
    if (!canExportPdf || !validateForm()) {
      return
    }

    setIsExportingPdf(true)
    setExportError('')

    try {
      const response = await fetch(pdfApiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(operation),
      })

      if (!response.ok) {
        const result: unknown = await response.json()
        const message =
          typeof result === 'object' &&
          result !== null &&
          'message' in result &&
          typeof result.message === 'string'
            ? result.message
            : 'Não foi possível gerar o PDF.'
        throw new Error(message)
      }

      const pdf = await response.blob()
      downloadBlob(
        pdf,
        `contrato-credsul-${safeFilename(operation.contractNumber)}.pdf`,
      )
    } catch (error) {
      console.error('Falha ao exportar o contrato PDF.', error)
      setExportError(
        error instanceof Error
          ? error.message
          : 'Não foi possível gerar o PDF. Verifique a conexão local.',
      )
    } finally {
      setIsExportingPdf(false)
    }
  }

  return {
    downloadPdf,
    downloadPng,
    exportError,
    canExportPdf,
    isExportingPdf,
    isExportingPng,
  }
}
