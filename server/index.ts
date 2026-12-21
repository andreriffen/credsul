import 'dotenv/config'
import { createServer } from 'node:http'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { chromium } from 'playwright'
import {
  formatLocalDateTime,
  getCurrentLocalDateTimeValue,
} from '../src/domain/date-time'
import { isOperationDraft } from '../src/domain/operation-validation'
import { createAuthManager } from './auth'
import { renderContractPdf } from './pdf/render-contract'

const port = Number(process.env.PDF_SERVER_PORT ?? '4174')
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PDF_SERVER_PORT must be a valid TCP port.')
}

const appPassword = process.env.APP_PASSWORD
if (!appPassword) {
  throw new Error('APP_PASSWORD must be configured in the server environment.')
}

const isProduction = process.env.NODE_ENV === 'production'
const allowedOrigins = new Set(
  (process.env.APP_ALLOWED_ORIGINS ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),
)

if (isProduction && allowedOrigins.size === 0) {
  throw new Error(
    'APP_ALLOWED_ORIGINS must contain the public HTTPS origin in production.',
  )
}

if (isProduction) {
  for (const origin of allowedOrigins) {
    let parsedOrigin: URL
    try {
      parsedOrigin = new URL(origin)
    } catch {
      throw new Error(`Invalid origin in APP_ALLOWED_ORIGINS: ${origin}`)
    }

    if (parsedOrigin.origin !== origin || parsedOrigin.protocol !== 'https:') {
      throw new Error(`APP_ALLOWED_ORIGINS must use exact HTTPS origins: ${origin}`)
    }
  }
}

if (isProduction && appPassword === '1234') {
  console.warn('APP_PASSWORD is still the weak demo password; change it before using real client data.')
}

const auth = createAuthManager({
  password: appPassword,
  secureCookies: isProduction,
})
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
  headers: Record<string, string> = {},
) {
  response.writeHead(statusCode, {
    'Cache-Control': 'no-store',
    'Content-Type': 'application/json; charset=utf-8',
    ...headers,
  })
  response.end(JSON.stringify(payload))
}

function getClientId(request: IncomingMessage) {
  const forwardedFor = request.headers['x-forwarded-for']
  const forwardedValues = Array.isArray(forwardedFor)
    ? forwardedFor.join(',')
    : forwardedFor
  const forwardedAddress = forwardedValues?.split(',').at(-1)?.trim()

  return forwardedAddress || request.socket.remoteAddress || 'unknown'
}

function isAllowedOrigin(request: IncomingMessage) {
  if (!isProduction) {
    return true
  }

  return Boolean(
    request.headers.origin && allowedOrigins.has(request.headers.origin),
  )
}

const server = createServer(async (request, response) => {
  const requestUrl = new URL(request.url ?? '/', 'http://127.0.0.1')

  if (request.method === 'GET' && requestUrl.pathname === '/api/health') {
    sendJson(response, 200, { status: 'ready' })
    return
  }

  if (request.method === 'GET' && requestUrl.pathname === '/api/session') {
    const token = auth.getSessionToken(request.headers.cookie)
    if (auth.isSessionValid(token)) {
      sendJson(response, 200, { authenticated: true })
      return
    }

    sendJson(response, 401, { authenticated: false }, {
      'Set-Cookie': auth.createLogoutCookie(),
    })
    return
  }

  if (request.method === 'POST' && requestUrl.pathname === '/api/login') {
    if (!isAllowedOrigin(request)) {
      sendJson(response, 403, { message: 'Origem da solicitação não permitida.' })
      return
    }

    try {
      const payload = await readJsonBody(request)
      const password =
        typeof payload === 'object' &&
        payload !== null &&
        'password' in payload &&
        typeof payload.password === 'string'
          ? payload.password
          : null

      if (password === null || password.length > 1024) {
        sendJson(response, 400, { message: 'Solicitação de login inválida.' })
        return
      }

      const result = auth.authenticate(password, getClientId(request))
      if (result.status === 'invalid') {
        sendJson(response, 401, { message: 'Senha inválida.' })
        return
      }
      if (result.status === 'rate_limited') {
        sendJson(
          response,
          429,
          { message: 'Muitas tentativas. Tente novamente mais tarde.' },
          { 'Retry-After': String(result.retryAfterSeconds) },
        )
        return
      }

      sendJson(
        response,
        200,
        { authenticated: true },
        { 'Set-Cookie': auth.createSessionCookie(result.token) },
      )
    } catch (error) {
      const bodyError = error instanceof RequestBodyError ? error : null
      if (!bodyError) {
        console.error('Login request failed.', error)
      }
      sendJson(
        response,
        bodyError?.statusCode ?? 500,
        {
          message: bodyError
            ? 'A solicitação de login não pôde ser lida.'
            : 'Não foi possível validar o acesso.',
        },
      )
    }
    return
  }

  if (request.method === 'POST' && requestUrl.pathname === '/api/logout') {
    if (!isAllowedOrigin(request)) {
      sendJson(response, 403, { message: 'Origem da solicitação não permitida.' })
      return
    }

    const token = auth.getSessionToken(request.headers.cookie)
    auth.revokeSession(token)
    sendJson(
      response,
      200,
      { authenticated: false },
      { 'Set-Cookie': auth.createLogoutCookie() },
    )
    return
  }

  if (request.method !== 'POST' || requestUrl.pathname !== '/api/contracts/pdf') {
    sendJson(response, 404, { message: 'Endpoint not found.' })
    return
  }

  if (!isAllowedOrigin(request)) {
    sendJson(response, 403, { message: 'Origem da solicitação não permitida.' })
    return
  }

  const sessionToken = auth.getSessionToken(request.headers.cookie)
  if (!auth.isSessionValid(sessionToken)) {
    sendJson(response, 401, { message: 'Autenticação necessária.' })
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
  console.log(`Credsul API listening on http://127.0.0.1:${port}`)
})

async function shutdown() {
  server.close()
  await browser.close()
}

process.once('SIGINT', () => void shutdown())
process.once('SIGTERM', () => void shutdown())
