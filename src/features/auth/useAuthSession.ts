import { useEffect, useState } from 'react'

export type AuthMode = 'demo' | 'server'

const demoSessionKey = 'credsul-demo-authenticated'
const authMode: AuthMode =
  import.meta.env.VITE_AUTH_MODE === 'demo' ? 'demo' : 'server'
const demoPassword = import.meta.env.VITE_DEMO_PASSWORD ?? ''

export function useAuthSession() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isChecking, setIsChecking] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function checkSession() {
      if (authMode === 'demo') {
        setIsAuthenticated(
          sessionStorage.getItem(demoSessionKey) === 'authenticated',
        )
        setIsChecking(false)
        return
      }

      try {
        const response = await fetch('/api/session', {
          credentials: 'same-origin',
        })

        if (response.status === 401) {
          if (active) {
            setIsAuthenticated(false)
          }
          return
        }
        if (!response.ok) {
          throw new Error(`Session check failed with status ${response.status}.`)
        }

        if (active) {
          setIsAuthenticated(true)
        }
      } catch (sessionError) {
        console.error('Failed to check the authentication session.', sessionError)
        if (active) {
          setError(
            'Não foi possível conectar ao serviço de autenticação. Tente novamente.',
          )
        }
      } finally {
        if (active) {
          setIsChecking(false)
        }
      }
    }

    void checkSession()
    return () => {
      active = false
    }
  }, [])

  async function login(password: string) {
    setError('')
    setIsSubmitting(true)

    try {
      if (authMode === 'demo') {
        if (!demoPassword) {
          throw new Error('VITE_DEMO_PASSWORD is not configured.')
        }
        if (password !== demoPassword) {
          setError('Senha inválida.')
          return
        }

        sessionStorage.setItem(demoSessionKey, 'authenticated')
        setIsAuthenticated(true)
        return
      }

      const response = await fetch('/api/login', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })

      if (response.status === 401) {
        setError('Senha inválida.')
        return
      }
      if (response.status === 429) {
        setError('Muitas tentativas. Aguarde antes de tentar novamente.')
        return
      }
      if (!response.ok) {
        throw new Error(`Login failed with status ${response.status}.`)
      }

      setIsAuthenticated(true)
    } catch (loginError) {
      console.error('Failed to log in.', loginError)
      setError(
        'Não foi possível validar o acesso. Verifique a conexão e tente novamente.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  async function logout() {
    if (authMode === 'demo') {
      sessionStorage.removeItem(demoSessionKey)
      setIsAuthenticated(false)
      return
    }

    const response = await fetch('/api/logout', {
      method: 'POST',
      credentials: 'same-origin',
    })
    if (!response.ok) {
      throw new Error(`Logout failed with status ${response.status}.`)
    }

    setIsAuthenticated(false)
  }

  return {
    authMode,
    error,
    isAuthenticated,
    isChecking,
    isSubmitting,
    login,
    logout,
  }
}
