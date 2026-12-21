import { useState } from 'react'
import type { FormEvent } from 'react'
import { companyProfile } from '../../domain/company'
import type { AuthMode } from './useAuthSession'

interface LoginScreenProps {
  authMode: AuthMode
  error: string
  isSubmitting: boolean
  onSubmit: (password: string) => Promise<void>
}

export function LoginScreen({
  authMode,
  error,
  isSubmitting,
  onSubmit,
}: LoginScreenProps) {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void onSubmit(password)
  }

  return (
    <main className="login-shell">
      <section className="login-card" aria-labelledby="login-title">
        <img
          alt={companyProfile.logoAlt}
          className="login-logo"
          src={companyProfile.logoSrc}
        />
        <p className="eyebrow">ACESSO RESTRITO</p>
        <h1 id="login-title">Entrar no Credsul</h1>
        <p className="login-intro">
          Informe a senha para acessar o gerador de contratos.
        </p>

        <form className="login-form" onSubmit={handleSubmit}>
          <label htmlFor="login-password">Senha</label>
          <div className="login-password-control">
            <input
              autoComplete="current-password"
              autoFocus
              id="login-password"
              onChange={(event) => setPassword(event.target.value)}
              required
              type={showPassword ? 'text' : 'password'}
              value={password}
            />
            <button
              aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
              aria-pressed={showPassword}
              className="login-password-toggle"
              onClick={() => setShowPassword((visible) => !visible)}
              type="button"
            >
              {showPassword ? 'Ocultar' : 'Mostrar'}
            </button>
          </div>
          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}
          <button
            className="login-submit"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? 'Verificando…' : 'Entrar'}
          </button>
        </form>

        {authMode === 'demo' && (
          <p className="login-demo-warning" role="note">
            Prévia pública de demonstração. O login não protege este site; não
            use dados reais de clientes.
          </p>
        )}

        <p className="login-footer">Credsul · Gerador de contratos</p>
      </section>
    </main>
  )
}
