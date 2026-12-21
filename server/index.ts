import { createServer } from 'node:http'
import type { ServerResponse } from 'node:http'
import { chromium } from 'playwright'
import {
  formatLocalDateTime,
  getCurrentLocalDateTimeValue,
} from '../src/domain/date-time'
import { isOperationDraft } from '../src/domain/operation-validation'
import { renderContractPdf } from './pdf/render-contract'

const port = Number(process.env.PDF_SERVER_PORT ?? '4174')
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PDF_SERVER_PORT must be a valid TCP port.')
}

const browser = await chromium.launch({ headless: true })

class RequestBodyError extends Error {
  constructor(
    message: string,
    readonly statusCode: 400 | 413,
  ) {
    super(message)
  }
}

async function readJsonBody(request: AsyncIterable<Buffer | string>) {
  const chunks: Buffer[] = []
  let size = 0

  for await (const chunk of request) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
    size += buffer.byteLength
    if (size > 128_000) {
      throw new RequestBodyError(
        'Request body exceeds the allowed size.',
        413,
      )
    }
    chunks.push(buffer)
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8')) as unknown
  } catch {
    throw new RequestBodyError('Request body must be valid JSON.', 400)
  }
}

function sendJson(
  response: ServerResponse,
  statusCode: number,
  payload: object,
) {
  response.writeHead(statusCode, {
    'Cache-Control': 'no-store',
    'Content-Type': 'application/json; charset=utf-8',
  })
  response.end(JSON.stringify(payload))
}

const server = createServer(async (request, response) => {
  const requestUrl = new URL(request.url ?? '/', 'http://127.0.0.1')

  if (request.method === 'GET' && requestUrl.pathname === '/api/health') {
    sendJson(response, 200, { status: 'ready' })
    return
  }

  if (request.method !== 'POST' || requestUrl.pathname !== '/api/contracts/pdf') {
    sendJson(response, 404, { message: 'Endpoint not found.' })
    return
  }

  try {
    const payload = await readJsonBody(request)
    if (!isOperationDraft(payload)) {
      sendJson(response, 400, { message: 'Invalid operation data.' })
      return
    }

    const fallbackDateTime = getCurrentLocalDateTimeValue()
    const operation = {
      ...payload,
      documentDateTime:
        payload.documentDateTime.trim() || fallbackDateTime,
      signatureDateTime:
        payload.signatureDateTime.trim() || fallbackDateTime,
    }
    const generatedAt = formatLocalDateTime(operation.documentDateTime)
    const pdf = await renderContractPdf(operation, generatedAt, browser)
    response.writeHead(200, {
      'Cache-Control': 'no-store',
      'Content-Disposition': 'attachment; filename="contrato-credsul.pdf"',
      'Content-Length': pdf.byteLength,
      'Content-Type': 'application/pdf',
    })
    response.end(pdf)
  } catch (error) {
    const bodyError = error instanceof RequestBodyError ? error : null
    console.error('PDF generation failed.', error)
    sendJson(
      response,
      bodyError?.statusCode ?? 500,
      {
        message: bodyError?.statusCode === 413
          ? 'Os dados enviados excedem o limite permitido.'
          : bodyError?.statusCode === 400
            ? 'Os dados enviados não são um JSON válido.'
          : 'Falha ao gerar o PDF. Verifique a configuração local do renderizador.',
      },
    )
  }
})

server.listen(port, '127.0.0.1', () => {
  console.log(`Local PDF service listening on http://127.0.0.1:${port}`)
})

async function shutdown() {
  server.close()
  await browser.close()
}

process.once('SIGINT', () => void shutdown())
process.once('SIGTERM', () => void shutdown())
