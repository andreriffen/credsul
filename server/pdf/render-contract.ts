import { readFile } from 'node:fs/promises'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { PDFDocument } from 'pdf-lib'
import type { Browser } from 'playwright'
import type { OperationDraft } from '../../src/domain/operation'
import { ContractDocument } from '../../src/features/contracts/composition/ContractDocument'
import { contractPages } from '../../src/features/contracts/composition/contract-definition'
import { applyDocumentChrome } from './apply-document-chrome'

const documentStylesUrl = new URL(
  '../../src/features/contracts/contract-document.css',
  import.meta.url,
)
const logoSvgUrl = new URL('../../public/assets/credsul-logo.svg', import.meta.url)

export async function renderContractPdf(
  operation: OperationDraft,
  generatedAt: string,
  browser: Browser,
) {
  const [documentStyles, logoSvg] = await Promise.all([
    readFile(documentStylesUrl, 'utf8'),
    readFile(logoSvgUrl, 'utf8'),
  ])
  const logoDataUri = `data:image/svg+xml;base64,${Buffer.from(logoSvg).toString('base64')}`
  const markup = renderToStaticMarkup(
    createElement(ContractDocument, {
      logoSrc: logoDataUri,
      operation,
      generatedAt,
    }),
  )
  const page = await browser.newPage()

  try {
    await page.setViewportSize({ width: 1200, height: 400 })
    await page.setContent(
      `<!doctype html>
      <html><body style="margin:0;padding:0">
        <img id="credsul-logo" alt="" src="${logoDataUri}"
          style="display:block;width:1200px;height:auto" />
      </body></html>`,
      { waitUntil: 'load' },
    )
    const logoPng = await page.locator('#credsul-logo').screenshot({
      omitBackground: true,
    })
    await page.setViewportSize({ width: 1280, height: 720 })
    await page.setContent(
      `<!doctype html>
      <html lang="pt-BR">
        <head>
          <meta charset="UTF-8" />
          <title>Credsul | Contrato de identificação</title>
          <style>${documentStyles}</style>
        </head>
        <body>${markup}</body>
      </html>`,
      { waitUntil: 'load' },
    )

    const renderedPdf = await page.pdf({
      format: 'A4',
      margin: {
        bottom: '33mm',
        left: '14mm',
        right: '14mm',
        top: '44mm',
      },
      printBackground: true,
      preferCSSPageSize: true,
    })
    const document = await PDFDocument.load(renderedPdf)
    const generatedDate = new Date()
    document.setTitle(
      `Contrato de Identificação Nº ${operation.contractNumber.trim() || '—'}`,
    )
    document.setAuthor('CREDSUL NEGOCIOS EMP. LTDA')
    document.setSubject(
      'Contrato conforme documento de referência; Anexos I a V não incluídos',
    )
    document.setCreator('Gerador de contratos Credsul')
    document.setKeywords([
      'Credsul',
      'contrato de identificação',
      'documento de referência',
    ])
    document.setCreationDate(generatedDate)
    document.setModificationDate(generatedDate)
    await applyDocumentChrome(
      document,
      generatedAt,
      logoPng,
      contractPages.map((page) => page.role),
    )

    return document.save()
  } finally {
    await page.close()
  }
}
