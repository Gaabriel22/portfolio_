# Checkpoint 16 — hardening de segurança

Data: 2026-08-22

## Escopo e modelo de ameaça

O portfólio é uma página pública, estática e sem autenticação, banco de dados, formulário persistido, analytics, cookies ou entrada remota de conteúdo. O risco relevante está na entrega ao navegador, nos destinos públicos tipados, na cadeia de dependências e em futuras regressões de fonte.

| Ameaça                          | Controle e resultado                                                                                                                                                                                                                                      |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Injeção e execução arbitrária   | React mantém encoding padrão; o scanner rejeita `eval`, `new Function`, `document.write` e atribuição de `innerHTML`. O único `dangerouslySetInnerHTML` permanece no JSON-LD, alimentado por conteúdo local validado e `serializeJsonLd`, que escapa `<`. |
| URLs e esquemas inseguros       | `https:` e `mailto:` são os únicos protocolos públicos aceitos. Hosts HTTPS usam allowlist centralizada; URLs inválidas, `javascript:` e hosts desconhecidos falham antes do build.                                                                       |
| Framing e clickjacking          | `frame-ancestors 'none'` é aplicado pela CSP e `X-Frame-Options: DENY` cobre clientes legados.                                                                                                                                                            |
| Confusão de content type        | `X-Content-Type-Options: nosniff` é enviado para a página, rotas de descoberta e imagens permanentes.                                                                                                                                                     |
| Vazamento de referrer           | `Referrer-Policy: no-referrer`; prefetch DNS desativado.                                                                                                                                                                                                  |
| Permissões excessivas           | `Permissions-Policy` nega accelerometer, browsing topics, câmera, geolocalização, giroscópio, magnetômetro, microfone, pagamentos e USB.                                                                                                                  |
| Mixed content e assets externos | CSP self-first, scanner de `http:`/CDN e Playwright de rede. A matriz encontrou zero subrecurso HTTP ou origem não aprovada.                                                                                                                              |
| Coleta ou chamada não aprovada  | `connect-src 'self'`; o fluxo completo gerou zero chamada externa, cookie ou envio de formulário. Links externos só navegam após ação do visitante.                                                                                                       |
| Segredo público                 | `.env*` permanece ignorado; o teste exige zero arquivo de ambiente rastreado e procura chaves privadas e prefixos de credenciais de alta confiança somente no código público. Nenhum achado.                                                              |
| Comprometimento de dependência  | lockfile rastreado, auditorias de produção e desenvolvimento separadas e proibição de `npm audit fix --force`. Resultados e risco residual estão abaixo.                                                                                                  |

## Headers e HTTPS

O `next.config.ts` desativa `X-Powered-By` e aplica a todas as rotas:

- `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: no-referrer`
- `Permissions-Policy` com as permissões não usadas negadas
- `X-Frame-Options: DENY`
- `X-DNS-Prefetch-Control: off`
- `X-Permitted-Cross-Domain-Policies: none`
- `X-XSS-Protection: 0`, desativando o filtro legado em favor da CSP

A origem canônica permanece HTTPS na Vercel. O HSTS entra em vigor quando este checkpoint for implantado e será conferido novamente na validação de ambiente do checkpoint 18. `preload` não é declarado porque o projeto não controla o domínio registrável `vercel.app` e não deve prometer inscrição inviável na preload list.

## CSP: Report-Only até enforcement

A política foi construída em `Content-Security-Policy-Report-Only`, exercitada sobre o build de produção e, após resolver o único aviso de compatibilidade, promovida para `Content-Security-Policy` por padrão. `SECURITY_CSP_REPORT_ONLY=1` mantém um caminho explícito para futuras mudanças de política.

Diretivas finais:

```text
default-src 'self';
script-src 'self' 'unsafe-inline';
script-src-attr 'none';
style-src 'self' 'unsafe-inline';
img-src 'self' data: blob:;
font-src 'self';
connect-src 'self';
media-src 'self';
manifest-src 'self';
worker-src 'none';
frame-src 'none';
object-src 'none';
base-uri 'self';
form-action 'self';
frame-ancestors 'none';
```

Produção não contém `unsafe-eval`; desenvolvimento adiciona somente `unsafe-eval`, `ws:` e `wss:` para o runtime de diagnóstico/HMR do React e Next.js.

### Exceção inline limitada

`unsafe-inline` continua necessário em `script-src` para os scripts inline de hidratação/React Flight emitidos pelo Next.js estático e para o JSON-LD nativo sanitizado. `style-src 'unsafe-inline'` cobre estilos inline do framework e transformações aplicadas por Motion/GSAP. A documentação instalada do Next.js 16 confirma que nonces exigiriam renderização dinâmica, eliminariam a geração estática e o cache CDN; esse custo não é proporcional para um site sem entrada não confiável ou dados de visitante.

O risco residual da exceção é limitado por `script-src-attr 'none'`, ausência de HTML arbitrário, conteúdo local validado, serializer seguro, zero fonte remota e scanner de sinks. Uma futura entrada remota reabre obrigatoriamente esta decisão.

`upgrade-insecure-requests` foi removido: WebKit atualiza inclusive assets do servidor local HTTP, impedindo a matriz sem representar a Vercel HTTPS. HSTS, redirect HTTPS da plataforma, CSP self-first e os testes de mixed content cobrem o objetivo sem essa diferença de navegador.

## Testes e execução

| Gate                        | Resultado                                                                                  |
| --------------------------- | ------------------------------------------------------------------------------------------ |
| CSP Report-Only             | 3/3 no Chromium desktop; zero violação após o ajuste de compatibilidade                    |
| CSP enforcement             | 15/15 em Chromium desktop, Firefox, WebKit, Chromium mobile e reduced motion               |
| Fluxo de segurança          | zero CSP, console, page error, request failure, mixed content, cookie ou origem inesperada |
| Testes Vitest               | 17 arquivos, 58 testes aprovados                                                           |
| Testes de segurança focados | 7 testes unitários e 15 testes Playwright aprovados                                        |
| `npm run format:check`      | passou                                                                                     |
| `npm run lint`              | passou                                                                                     |
| `npm run typecheck`         | passou                                                                                     |
| `npm run build`             | passou; homepage e rotas auxiliares continuaram estáticas                                  |

O launcher do `webServer` do Playwright passou a chamar o binário do Next diretamente. Isso evita o processo-filho órfão criado por `npm run start` no Windows e permite ao runner encerrar o servidor depois da suíte.

## Auditoria de dependências

### Produção

- 27 dependências auditadas
- 0 informativas, 0 baixas, 0 moderadas, 0 altas e 0 críticas

### Desenvolvimento

- 852 dependências auditadas
- 10 pacotes sinalizados: 2 baixos, 1 moderado, 7 altos e 0 críticos
- todos pertencem à árvore exclusiva de desenvolvimento de `@lhci/cli@0.15.1`
- advisories raiz: `tmp` (symlink/temp write e path traversal), `extract-zip` (symlink path traversal) e `uuid` (buffer bounds)

`0.15.1` é a versão mais recente publicada de `@lhci/cli`. O npm oferece somente o downgrade semver-major para `0.1.0`, que quebraria a configuração e não é uma remediação aceitável. Nenhuma correção forçada foi aplicada. O risco residual está isolado ao tooling local/CI do Lighthouse, não entra no bundle de produção e deve ser reavaliado quando o LHCI publicar uma árvore corrigida.

## Limite do diff

O diff contém somente configuração e módulos de segurança, centralização da allowlist de URLs, testes unitários/E2E, o launcher controlável do Playwright, script de gate, checklist e esta evidência. `docs/` continua privado e não rastreado.
