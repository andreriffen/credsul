import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  createAuthManager,
  LOGIN_WINDOW_MS,
  SESSION_MAX_AGE_MS,
} from '../server/auth.ts'

test('valid password creates a secure session cookie', () => {
  const auth = createAuthManager({
    password: '1234',
    secureCookies: true,
  })
  const result = auth.authenticate('1234', '127.0.0.1')

  assert.equal(result.status, 'authenticated')
  if (result.status !== 'authenticated') {
    return
  }

  const cookie = auth.createSessionCookie(result.token)
  assert.match(cookie, /HttpOnly/i)
  assert.match(cookie, /SameSite=Lax/i)
  assert.match(cookie, /Secure/i)
  assert.equal(auth.isSessionValid(result.token), true)
  assert.equal(
    auth.getSessionToken(cookie),
    result.token,
  )
})

test('sessions expire after the fixed 90-day lifetime and can be revoked', () => {
  let currentTime = 1_000
  const auth = createAuthManager({
    password: '1234',
    secureCookies: false,
    now: () => currentTime,
  })
  const result = auth.authenticate('1234', '127.0.0.1')

  assert.equal(result.status, 'authenticated')
  if (result.status !== 'authenticated') {
    return
  }

  currentTime += SESSION_MAX_AGE_MS - 1
  assert.equal(auth.isSessionValid(result.token), true)
  currentTime += 1
  assert.equal(auth.isSessionValid(result.token), false)

  const newSession = auth.authenticate('1234', '127.0.0.1')
  assert.equal(newSession.status, 'authenticated')
  if (newSession.status === 'authenticated') {
    assert.equal(auth.revokeSession(newSession.token), true)
    assert.equal(auth.isSessionValid(newSession.token), false)
  }
})

test('five failed attempts are limited for fifteen minutes', () => {
  let currentTime = 1_000
  const auth = createAuthManager({
    password: '1234',
    secureCookies: false,
    now: () => currentTime,
  })

  for (let attempt = 0; attempt < 5; attempt += 1) {
    assert.equal(auth.authenticate('wrong', 'client-1').status, 'invalid')
  }

  const limited = auth.authenticate('1234', 'client-1')
  assert.equal(limited.status, 'rate_limited')
  if (limited.status === 'rate_limited') {
    assert.ok(limited.retryAfterSeconds > 0)
  }

  currentTime += LOGIN_WINDOW_MS
  assert.equal(auth.authenticate('wrong', 'client-1').status, 'invalid')
  assert.equal(auth.authenticate('1234', 'client-2').status, 'authenticated')
})

test('password configuration is required', () => {
  assert.throws(
    () => createAuthManager({ password: '', secureCookies: false }),
    /APP_PASSWORD must be configured/,
  )
})
