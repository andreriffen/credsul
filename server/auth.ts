import { createHash, randomBytes, timingSafeEqual } from 'node:crypto'
import { parse, serialize } from 'cookie'

export const SESSION_COOKIE_NAME = 'credsul_session'
export const SESSION_MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000
export const LOGIN_WINDOW_MS = 15 * 60 * 1000
export const MAX_LOGIN_ATTEMPTS = 5

interface AuthManagerOptions {
  password: string
  secureCookies: boolean
  now?: () => number
}

interface FailedLoginWindow {
  attempts: number
  expiresAt: number
}

export type LoginAttempt =
  | { status: 'authenticated'; token: string }
  | { status: 'invalid' }
  | { status: 'rate_limited'; retryAfterSeconds: number }

function hashToken(token: string) {
  return createHash('sha256').update(token).digest('hex')
}

function passwordsMatch(attempt: string, expected: string) {
  const attemptBuffer = Buffer.from(attempt)
  const expectedBuffer = Buffer.from(expected)

  return (
    attemptBuffer.byteLength === expectedBuffer.byteLength &&
    timingSafeEqual(attemptBuffer, expectedBuffer)
  )
}

export function createAuthManager({
  password,
  secureCookies,
  now = Date.now,
}: AuthManagerOptions) {
  if (!password) {
    throw new Error('APP_PASSWORD must be configured before starting the server.')
  }

  const sessions = new Map<string, number>()
  const failedLogins = new Map<string, FailedLoginWindow>()

  function removeExpiredState(currentTime: number) {
    for (const [tokenHash, expiresAt] of sessions) {
      if (expiresAt <= currentTime) {
        sessions.delete(tokenHash)
      }
    }

    for (const [clientId, window] of failedLogins) {
      if (window.expiresAt <= currentTime) {
        failedLogins.delete(clientId)
      }
    }
  }

  return {
    authenticate(attempt: string, clientId: string): LoginAttempt {
      const currentTime = now()
      removeExpiredState(currentTime)

      const key = clientId || 'unknown'
      const window = failedLogins.get(key)

      if (window && window.attempts >= MAX_LOGIN_ATTEMPTS) {
        return {
          status: 'rate_limited',
          retryAfterSeconds: Math.max(
            1,
            Math.ceil((window.expiresAt - currentTime) / 1000),
          ),
        }
      }

      if (!passwordsMatch(attempt, password)) {
        failedLogins.set(key, {
          attempts: (window?.attempts ?? 0) + 1,
          expiresAt: window?.expiresAt ?? currentTime + LOGIN_WINDOW_MS,
        })
        return { status: 'invalid' }
      }

      failedLogins.delete(key)
      const token = randomBytes(32).toString('base64url')
      sessions.set(hashToken(token), currentTime + SESSION_MAX_AGE_MS)
      return { status: 'authenticated', token }
    },

    getSessionToken(cookieHeader: string | undefined) {
      if (!cookieHeader) {
        return ''
      }
      return parse(cookieHeader)[SESSION_COOKIE_NAME] ?? ''
    },

    isSessionValid(token: string) {
      if (!token) {
        return false
      }

      const tokenHash = hashToken(token)
      const expiresAt = sessions.get(tokenHash)
      if (expiresAt === undefined) {
        return false
      }

      if (expiresAt <= now()) {
        sessions.delete(tokenHash)
        return false
      }

      return true
    },

    revokeSession(token: string) {
      return token ? sessions.delete(hashToken(token)) : false
    },

    createSessionCookie(token: string) {
      return serialize(SESSION_COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: 'lax',
        secure: secureCookies,
        path: '/',
        maxAge: SESSION_MAX_AGE_MS / 1000,
      })
    },

    createLogoutCookie() {
      return serialize(SESSION_COOKIE_NAME, '', {
        httpOnly: true,
        sameSite: 'lax',
        secure: secureCookies,
        path: '/',
        maxAge: 0,
      })
    },
  }
}
