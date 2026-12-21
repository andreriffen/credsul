import { useRef, useState } from 'react'
import { companyProfile } from './domain/company'
import type { OperationDraft } from './domain/operation'
import { createInitialOperation } from './domain/operation-initial-state'
import { LoginScreen } from './features/auth/LoginScreen'
import type { AuthMode } from './features/auth/useAuthSession'
import { useAuthSession } from './features/auth/useAuthSession'
import { ContractPreview } from './features/contracts/ContractPreview'
import { OperationForm } from './features/operations/OperationForm'
import './App.css'
import './features/contracts/contract-document.css'

function App() {
  const auth = useAuthSession()

  if (auth.isChecking) {
    return (
      <main className="auth-loading" role="status">
        Verificando acesso…
      </main>
    )
  }

  if (!auth.isAuthenticated) {
    return (
      <LoginScreen
        authMode={auth.authMode}
        error={auth.error}
        isSubmitting={auth.isSubmitting}
        onSubmit={auth.login}
      />
    )
  }

  return (
    <ContractWorkspace authMode={auth.authMode} onLogout={auth.logout} />
  )
}

interface ContractWorkspaceProps {
  authMode: AuthMode
  onLogout: () => Promise<void>
}

function ContractWorkspace({ authMode, onLogout }: ContractWorkspaceProps) {
  const [operation, setOperation] = useState(createInitialOperation)
  const [logoutError, setLogoutError] = useState('')
  const operationFormRef = useRef<HTMLFormElement>(null)

  function updateOperation<K extends keyof OperationDraft>(
    key: K,
    value: OperationDraft[K],
  ) {
    setOperation((current) => ({ ...current, [key]: value }))
  }

  async function handleLogout() {
    setLogoutError('')
    try {
      await onLogout()
    } catch (error) {
      console.error('Failed to end the authentication session.', error)
      setLogoutError('Não foi possível encerrar a sessão. Tente novamente.')
    }
  }

  return (
    <div className="app-shell">
      <header className="topbar no-print">
        <a
          className="brand"
          href={import.meta.env.BASE_URL}
          aria-label="Credsul — início"
        >
          <img
            alt={companyProfile.logoAlt}
            className="brand-logo"
            src={companyProfile.logoSrc}
          />
        </a>
        <span className="topbar-label">GERADOR DE CONTRATOS</span>
        <div className="topbar-actions">
          <span className="environment-badge">
            <span className="status-dot" />
            {authMode === 'demo' ? 'Demonstração pública' : 'Sessão protegida'}
          </span>
          <button
            className="logout-button"
            onClick={() => void handleLogout()}
            type="button"
          >
            Sair
          </button>
        </div>
      </header>

      <main className="workspace">
        {logoutError && (
          <p className="auth-inline-error" role="alert">
            {logoutError}
          </p>
        )}
        <div className="page-heading no-print">
          <div>
            <p className="eyebrow">OPERAÇÕES IMOBILIÁRIAS</p>
            <h1>Nova operação</h1>
            <p className="intro">
              Preencha os dados para preparar a revisão do contrato.
            </p>
          </div>
          <span className="draft-badge">Rascunho</span>
        </div>

        <div className="content-grid">
          <section className="panel form-panel no-print" aria-labelledby="form-title">
            <div className="panel-heading">
              <div>
                <h2 id="form-title">Dados da operação</h2>
                <p>
                  Todos os campos são opcionais; os dados ficam somente nesta
                  sessão do navegador.
                </p>
              </div>
            </div>
            <OperationForm
              formRef={operationFormRef}
              operation={operation}
              onChange={updateOperation}
            />
          </section>

          <aside className="preview-column">
            <ContractPreview
              operation={operation}
              validateForm={() => operationFormRef.current?.reportValidity() ?? true}
            />
          </aside>
        </div>

        <footer className="workspace-footer no-print">
          <span>Credsul · Gerador de contratos</span>
          <span>Pré-visualização e geração local do contrato</span>
        </footer>
      </main>
    </div>
  )
}

export default App
