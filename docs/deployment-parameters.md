# Acesso e implantação

## GitHub Pages e Hostinger

GitHub Pages publica arquivos estáticos e não executa Node.js. O workflow gera uma demonstração com a tela de login, senha `1234` e estado em `sessionStorage`; essa barreira é apenas visual, pois o código e a senha demonstrativa são públicos. O PDF é montado no próprio navegador, sem API, em páginas rasterizadas (não pesquisáveis/selecionáveis como texto). Não use dados reais.

Na hospedagem Node, a senha fica em configuração privada lida pelo servidor. O serviço atual usa `node:http`, gera PDFs com Playwright/Chromium e `pdf-lib`, e mantém sessões em memória. Não há banco, contas individuais ou Docker nesta etapa.

## Parâmetros

| Grupo | Parâmetro | Exemplo | Regra |
|---|---|---|---|
| Build público | `VITE_BASE_PATH` | `/<repo>/` | Caminho-base do frontend. O workflow do Pages obtém o valor automaticamente. |
| Build público | `VITE_AUTH_MODE` | `demo` ou `server` | `demo` somente no GitHub Pages; `server` usa os endpoints de autenticação Node. |
| Build público | `VITE_DEMO_PASSWORD` | `1234` | Senha de demonstração visível no JavaScript publicado. Nunca é um segredo de produção. |
| Build público | `VITE_PDF_API_URL` | `/api/contracts/pdf` | Vazio no Pages, que monta o PDF no navegador; na aplicação Node, usa a rota protegida do mesmo domínio. |
| Segredo do servidor | `APP_PASSWORD` | Definido fora do repositório | Lido somente pelo processo Node a partir do `.env` ignorado pelo Git ou do ambiente privado da hospedagem. `1234` serve apenas para testes locais/demonstração; não reutilize essa senha na VPS, pois ela aparece no workflow público do Pages. |
| Servidor | `APP_ALLOWED_ORIGINS` | `https://app.exemplo.com` | Origens exatas permitidas em produção, separadas por vírgula. Exige HTTPS. |
| Servidor | `PDF_SERVER_PORT` | `4174` | Porta da API Node; o Vite encaminha `/api` para essa porta no desenvolvimento. |
| Sessão | Duração/armazenamento | 90 dias, memória | Expiração fixa, sem renovação automática; reiniciar o serviço encerra as sessões. Não há persistência ou banco. |
| Proteção | Limite de login | 5 falhas / 15 min / IP | Limite em memória; reinicia com o processo. |
| Infraestrutura | HTTPS | Obrigatório para uso real | O cookie de produção é `HttpOnly`, `SameSite=Lax` e `Secure`. Não envie senha ou dados de contrato por HTTP. |

Qualquer `VITE_*` é incorporado ao JavaScript e visível a visitantes. Não coloque `APP_PASSWORD` ou outros segredos nesse prefixo. O arquivo `.env.example` contém apenas nomes e valores não secretos; configure a senha real localmente ou na hospedagem.

Na VPS, a tela React também é entregue ao navegador e pode ser inspecionada; o bloqueio visual não oculta o código. A verificação de sessão no servidor protege a API de geração de PDF. Não trate isso como confidencialidade dos arquivos estáticos.

## Publicação

- O workflow `.github/workflows/deploy-pages.yml` publica a demonstração em `main` e no acionamento manual.
- Habilite **Settings → Pages → Build and deployment → GitHub Actions** no repositório.
- Para desenvolvimento local, copie `.env.example` para `.env` e defina `APP_PASSWORD=1234` somente para testes.
- Na hospedagem, defina `NODE_ENV=production`, uma `APP_PASSWORD` privada e diferente de `1234`, e `APP_ALLOWED_ORIGINS` com a origem HTTPS. A aplicação não guarda operações nem arquivos.
- A faixa/plano Hostinger ainda não foi escolhido. Antes de contratar ou publicar, confirme suporte a processo Node persistente, Playwright/Chromium e HTTPS. O plano pode ser compartilhado; não presumir VPS dedicada, domínio, Nginx ou Docker.

Mesmo com a senha fora do browser, uma senha compartilhada e limite de tentativas são uma barreira básica, não proteção adequada para contratos reais. O Pages público nunca protege dados. Não envie documentos preenchidos, dados pessoais ou segredos ao site de demonstração.

## Prompt para revisar a configuração com o Copilot

```text
Revise docs/deployment-parameters.md e a autenticação implementada neste projeto. O frontend é React/Vite; o backend usa node:http, dotenv e cookies de sessão, sem banco. O modo demo do GitHub Pages é público e não oferece proteção real.

Procure inconsistências de configuração e explique os requisitos para hospedar o serviço Node com Playwright/Chromium e HTTPS em Hostinger. Não crie Dockerfile, Compose, banco ou cadastro de usuários sem aprovação.

Não altere o texto jurídico, marcadores autorizados, cláusulas, páginas ou campos do contrato. Nunca mova segredos para VITE_*, HTML ou JavaScript.
```

## Prompt para o assistente da Hostinger

```text
Estou avaliando o plano Hostinger de menor custo para publicar um gerador de contratos Credsul. Ainda não sei se será hospedagem compartilhada ou VPS, não tenho domínio definido e não quero gerar arquivos de implantação agora.

O projeto usa React/Vite, um serviço Node.js com node:http e geração de PDF por Playwright/Chromium e pdf-lib. A autenticação usa senha compartilhada configurada somente no servidor, cookies de sessão e nenhum banco de dados. A demonstração GitHub Pages é pública e não deve receber dados reais.

Informe quais planos Hostinger suportam processo Node persistente, Playwright/Chromium e HTTPS, e se é possível operar sem domínio. Separe limitações da hospedagem compartilhada e da VPS. Não proponha serviços ou infraestrutura desnecessários e aguarde aprovação antes de gerar configurações.
```
