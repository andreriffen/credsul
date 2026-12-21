# GitHub Pages e futura VPS Hostinger

## Diferença entre os ambientes

GitHub Pages publica arquivos estáticos. Ele executa o frontend já compilado, mas não inicia o serviço Node.js de geração de PDF nem executa containers. A publicação serve para validar o formulário, a navegação, a identidade visual e a exportação PNG. O botão de PDF fica desativado nesse build.

Uma VPS da Hostinger pode executar o serviço Node.js e, se desejado, containers Docker. A configuração Docker ainda não faz parte deste projeto. O serviço atual gera PDFs com Playwright/Chromium e `pdf-lib`, escuta somente em `127.0.0.1` e usa `PDF_SERVER_PORT`; portanto, ainda precisa de ajustes de rede antes de ser executado em container.

## Matriz de parâmetros

| Grupo | Parâmetro | Exemplo | Situação e regra |
|---|---|---|---|
| Build público | `VITE_BASE_PATH` | `/credsul-contract-generator/` | Caminho-base do frontend. O workflow do Pages obtém esse valor automaticamente; localmente, use `/`. Não contém segredo. |
| Build público | `VITE_PDF_API_URL` | `/api/contracts/pdf` | Endereço público do serviço PDF. Vazio desativa PDF em builds de produção, como o Pages. Em desenvolvimento, o Vite usa o proxy local. Não contém segredo. |
| Serviço local | `PDF_SERVER_PORT` | `4174` | Porta atual do serviço Node e destino do proxy de desenvolvimento. O padrão atual é `4174`; localmente pode ser sobrescrita no ambiente do processo. |
| Runtime futuro | `NODE_ENV` | `production` | Convenção do Node para o runtime de produção; confirmar o uso e o comportamento antes de padronizar. |
| Runtime futuro | `HOST` | `0.0.0.0` | Necessário para o serviço aceitar conexões vindas de outros containers/reverse proxy. Ainda não é configurável pelo servidor atual, que escuta em `127.0.0.1`. |
| Segredo futuro | `SESSION_SECRET` | Gerado fora do repositório | Não aplicável hoje: a aplicação não tem sessão nem autenticação. Se isso for implementado, guardar somente no ambiente seguro do servidor. |
| Segredo futuro | `APP_PASSWORD_HASH` | Hash gerado fora do repositório | Não aplicável hoje: não há login. Nunca inserir senha ou hash em `VITE_*`, HTML ou JavaScript público. |
| Infraestrutura futura | `HEALTHCHECK_PATH` | `/api/health` | Endpoint existente para verificar o serviço PDF; configurar o healthcheck quando houver container. |
| Infraestrutura futura | Política de reinício | `unless-stopped` | Configuração do Docker Compose, não variável da aplicação. Ainda não há Compose. |
| Infraestrutura futura | Domínio e HTTPS | Configurados no proxy reverso | TLS e domínio pertencem à infraestrutura, não ao build do frontend. |
| Persistência futura | Volumes | Nenhum no protótipo | A aplicação não persiste operações nem arquivos. Não adicionar volume até existir requisito de armazenamento. |

`VITE_*` é incorporado ao JavaScript e fica visível a qualquer visitante. Somente configurações públicas, como uma URL de API, podem usar esse prefixo. Não há autenticação, banco de dados ou armazenamento persistente nesta versão.

## Configuração incluída

- `.github/workflows/deploy-pages.yml` compila e publica `dist` ao enviar alterações para `main` ou iniciar o workflow manualmente.
- O workflow calcula o caminho-base do repositório e omite o endpoint PDF.
- `.env.example` documenta as duas variáveis públicas de build; copie-o para `.env.local` para uma configuração local. Não coloque segredos nesse arquivo.
- Para publicar, habilite **Settings → Pages → Build and deployment → GitHub Actions** no repositório.

Trate a página como pública e use somente dados fictícios. Os dados preenchidos não são enviados a um backend nem salvos pelo aplicativo, mas o código e a página publicados podem ser acessados conforme a visibilidade e as configurações do repositório.

## Prompt para discutir a parametrização com o Copilot

```text
Analise este projeto e revise a proposta de parâmetros em docs/deployment-parameters.md para uma futura implantação na VPS Hostinger.

Contexto: o frontend é React/Vite; o serviço Node gera PDF usando Playwright/Chromium e pdf-lib. GitHub Pages hospeda somente o frontend estático e não executa Node.js ou Docker. O workflow de Pages já está em .github/workflows/deploy-pages.yml.

Proponha uma matriz simples separando variáveis públicas de build, variáveis privadas de runtime e configurações de infraestrutura. Identifique lacunas e explique quais ajustes o servidor precisa para funcionar em container. Não crie Dockerfile, Compose, autenticação, banco de dados ou persistência nesta etapa.

Restrições: não alterar o texto jurídico, os marcadores variáveis autorizados, a ordem/quantidade de cláusulas ou páginas, nem adicionar campos ao formulário. Não colocar segredos em VITE_* ou no frontend. Entregue a proposta antes de qualquer implementação.
```

## Prompt para o assistente da Hostinger

```text
Quero planejar a futura implantação deste aplicativo em uma VPS Hostinger. Ainda não gere arquivos de implantação.

O projeto tem um frontend React/Vite e um serviço Node.js que gera PDF com Playwright/Chromium e pdf-lib. O serviço atual usa PDF_SERVER_PORT (padrão 4174), responde em /api/health e /api/contracts/pdf, mas escuta em 127.0.0.1. O GitHub Pages será usado apenas para uma prévia estática; ele não executa backend ou containers.

Proponha uma arquitetura pequena para a VPS, incluindo roteamento HTTPS para o frontend/API, porta interna, healthcheck, política de reinício e dependências do Chromium. Diferencie parâmetros de build, runtime, infraestrutura e segredos. Não adicione banco de dados, autenticação, volumes persistentes ou serviços desnecessários. Nunca coloque segredos no frontend ou dentro da imagem. Liste os ajustes necessários e aguarde aprovação antes de gerar Dockerfile ou Compose.
```

Esta proposta é um ponto de partida para revisão, não uma afirmação de que o serviço já esteja pronto para produção ou containerização.
