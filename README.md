# Gabriel Amaral — portfólio

Portfólio pessoal de Gabriel Amaral, desenvolvedor Full Stack em São Paulo.

Produção: [gabrielamaral.vercel.app](https://gabrielamaral.vercel.app/)

## Por que este projeto existe

O objetivo não é apenas reunir tecnologias e experiências em uma página. O site foi criado para demonstrar, na própria implementação, como decisões de produto, interface e engenharia podem coexistir sem transformar acessibilidade, desempenho ou clareza em ajustes posteriores.

A direção visual parte de um laboratório de engenharia: relações, fluxos e evidências substituem os padrões comuns de portfólios de desenvolvimento, como terminais decorativos, dashboards genéricos, partículas e ambientes espaciais. O impacto visual precisa comunicar alguma coisa; quando um efeito não acrescenta informação, ele não entra no projeto.

Este README é o mapa das decisões e de suas consequências. O OpenSpec em [`openspec/changes/build-engineering-lab-portfolio`](openspec/changes/build-engineering-lab-portfolio/) registra a especificação, as tarefas e as evidências detalhadas de cada checkpoint.

## Princípios de implementação

1. **Conteúdo antes do efeito.** Identidade, experiência, projetos, relações técnicas e contato existem no HTML inicial. JavaScript aprimora a experiência, mas não é requisito para compreender ou usar o site.
2. **Movimento com função.** Animações indicam hierarquia, progresso, relação ou resposta a uma interação. Não há loops ambientais nem movimento puramente ornamental.
3. **Prova em vez de decoração.** Projetos sem capturas reais são apresentados por arquitetura, decisões e resultados verificáveis, sem mockups ou métricas inventadas.
4. **Ambição limitada por budgets.** A proposta visual só é aceita quando permanece dentro dos limites de JavaScript, transferência, Core Web Vitals, acessibilidade e compatibilidade.
5. **Fatos legíveis por pessoas e máquinas.** O mesmo conteúdo visível sustenta SEO, descoberta por sistemas de IA e dados estruturados; não existem textos ocultos, schemas sem respaldo ou sinais artificiais de autoridade.

## Decisões de arquitetura

| Decisão                                       | Por quê                                                                                                                   | Consequência                                                                                                  |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Next.js 16, React 19 e TypeScript             | A página precisa combinar geração estática, metadata, imagens sociais e pequenas áreas interativas com validação de tipos | O conteúdo essencial permanece server-rendered e as fronteiras client-side ficam explícitas                   |
| Conteúdo tipado separado da apresentação      | Dados profissionais mudam em ritmo diferente dos componentes visuais                                                      | Experiências, projetos e tecnologias podem ser revisados sem reescrever a composição da página                |
| Server Components por padrão                  | Enviar menos JavaScript melhora carregamento e mantém o conteúdo disponível antes da hidratação                           | Grafo, revelações e sequência horizontal são ilhas client-side pequenas e isoladas                            |
| Tailwind CSS 4 como camada principal          | Utilitários próximos dos componentes facilitam controlar variações e evitam uma folha global monolítica                   | CSS global fica restrito a tokens, base, acessibilidade e comportamentos que realmente atravessam componentes |
| Motion e GSAP com responsabilidades distintas | Estados locais e uma narrativa presa ao scroll têm necessidades diferentes                                                | Motion cuida de revelações e feedback; GSAP é carregado sob demanda e controla somente a sequência horizontal |
| Fonte e ícones locais                         | Evitar requisições externas reduz dependências de rede e melhora previsibilidade, privacidade e renderização              | Bricolage Grotesque e o sprite baseado em Simple Icons fazem parte do build                                   |

O grafo de tecnologias não é uma nuvem de logos. Seus caminhos vêm de um modelo de relações explícito e a mesma informação existe em uma representação textual sem SVG ou JavaScript. Isso permite que a peça visual demonstre como interface, serviços, dados, qualidade e entrega se conectam sem depender de cor, animação ou precisão do ponteiro.

## Estrutura por responsabilidade

```text
app/          rotas, metadata, assets sociais e composição server-side
components/   layout, seções, grafo, movimento, projetos e primitivas de UI
content/      fatos profissionais e modelos tipados exibidos pelo site
lib/          regras de grafo, schema, SEO, segurança e validação
styles/       tokens e estilos transversais
tests/        unidades, acessibilidade, fluxos E2E e inspeção visual
openspec/     decisões, requisitos, tarefas e evidências de engenharia
```

Essa separação impede que conteúdo, animação, SEO e regras de segurança acabem concentrados em um único componente de página. Também deixa as partes verificáveis de forma independente.

## Acessibilidade e responsividade

WCAG 2.2 A/AA é requisito de arquitetura, não uma etapa final. A versão estática já oferece landmarks, ordem de leitura, hierarquia de títulos, skip-link, links de contato e alternativas textuais. A camada interativa preserva equivalência entre teclado, ponteiro e toque, além de foco visível e estados anunciados.

A sequência horizontal é usada apenas quando há espaço e condições adequadas. Viewports estreitos, toque impreciso, zoom alto, movimento reduzido ou JavaScript desativado recebem imediatamente um fluxo vertical. Cores forçadas, espaçamento de texto e reflow também fazem parte da matriz porque uma pontuação automática isolada não demonstra usabilidade.

Os testes combinam axe-core, componentes e Playwright em Chromium, Firefox e WebKit, com larguras de 320 a 2560 pixels. Uma leitura manual completa com NVDA ainda depende de um ambiente com o leitor instalado e, por isso, não é declarada como concluída.

## SEO, descoberta por IA e dados estruturados

SEO, AI SEO e GEO partem da mesma decisão: publicar conteúdo factual, extraível e coerente. A página inclui canonical, metadata social, `robots.txt`, `sitemap.xml` e JSON-LD server-rendered com `Person`, `WebSite`, `ProfilePage` e `CreativeWork`.

As entidades usam relações estáveis por `@id`; perfis públicos aparecem em `sameAs` e tecnologias verificáveis em `knowsAbout`. O Schema.org Validator encontrou 1 item com 0 erros e 0 avisos na página de produção. Essa estrutura facilita interpretação, mas não é apresentada como garantia de indexação, rich results ou citações por sistemas de IA.

## Segurança e privacidade

Ser um site estático reduz a superfície de ataque, mas não a elimina. A implementação protege a entrega no navegador, os destinos externos e a cadeia de dependências.

Não há formulário persistido, autenticação, banco de dados, analytics, cookies ou coleta própria de visitantes. O contato acontece por links diretos, evitando armazenar dados pessoais sem uma necessidade de produto. Em produção, CSP, HSTS, política de permissões, proteção contra framing, `nosniff` e uma política de referência restritiva limitam comportamentos não previstos.

`npm audit --omit=dev` registra 0 vulnerabilidades de produção. O audit completo registra 10 vulnerabilidades transitivas em Lighthouse CI, uma ferramenta usada somente no desenvolvimento. O reparo automático exigiria uma alteração incompatível; por isso, não foi mascarado com `npm audit fix --force`.

## Performance

Os budgets existem para impedir que o visual consuma a experiência básica. Eles foram medidos após a inclusão do grafo e das camadas de movimento, não apenas sobre uma página vazia.

| Métrica                       |  Limite | Resultado final |
| ----------------------------- | ------: | --------------: |
| JavaScript inicial comprimido | 170 KiB |      138,05 KiB |
| Transferência inicial         |   1 MiB |      224,11 KiB |
| LCP mediano em laboratório    |   2,5 s |         2,416 s |
| TBT máximo                    |  200 ms |           98 ms |
| CLS máximo                    |     0,1 |               0 |

Três execuções Lighthouse CI do build de produção registraram Performance `98/97/97` e `100` em Accessibility, Best Practices e SEO em todas as execuções. A repetição evita tratar uma amostra favorável como resultado estável. INP de campo ainda não está disponível; perfis de interação em laboratório são usados apenas como evidência complementar.

## Escolhas deliberadamente recusadas

- **Three.js e WebGL:** foram avaliados, mas não transmitiriam informação que justificasse o custo de JavaScript, renderização e acessibilidade.
- **Scroll suave artificial:** a narrativa horizontal preserva o scroll nativo antes e depois da seção e nunca substitui a barra do navegador.
- **Uma única biblioteca de animação:** forçar Motion ou GSAP a resolver todos os casos aumentaria complexidade; cada uma controla uma árvore de DOM diferente.
- **Capturas fictícias de projetos:** diagramas usam somente relações e decisões sustentadas pelo projeto apresentado.
- **Formulário de contato:** seria necessário coletar, validar e proteger dados sem gerar valor suficiente para esta versão.
- **Correções forçadas de dependências:** uma auditoria não fica “verde” às custas de quebrar compatibilidade ou esconder risco residual.

## Desenvolvimento e validação

```bash
npm ci
npm run dev
```

| Comando                      | Finalidade                                                  |
| ---------------------------- | ----------------------------------------------------------- |
| `npm run test:quality`       | Formatação, lint, tipos, Vitest e build de produção         |
| `npm run test:e2e`           | Fluxos funcionais no build de produção e nos três motores   |
| `npm run test:visual`        | Estados visuais determinísticos para inspeção               |
| `npm run test:profile`       | Perfis de interação, long tasks e estabilidade de layout    |
| `npm run test:lighthouse`    | Budgets e categorias Lighthouse em três execuções           |
| `npm run test:accessibility` | Testes focados de semântica e acessibilidade em componentes |
| `npm run test:security`      | Headers, origens confiáveis e comportamento de segurança    |

Os testes são separados porque respondem a riscos diferentes: Vitest oferece retorno rápido sobre regras e componentes; Playwright verifica comportamento real, engines e preferências; inspeção visual encontra problemas que assertions não descrevem; Lighthouse mede regressões sob um perfil controlado.

## Evidência da release atual

Validação concluída em 22 de agosto de 2026:

- 17 arquivos e 58 testes Vitest passaram
- 94 testes Playwright passaram; 61 casos foram ignorados intencionalmente quando não se aplicavam ao projeto ou à condição testada
- 9 cenários visuais passaram e as capturas críticas foram inspecionadas
- a geração estática concluiu 8/8 páginas sem erro
- o preview da Vercel respondeu por HTTPS com canonical de produção, JSON-LD no HTML e assets sociais permanentes

O Lighthouse do preview registrou `98/100/93/66`. Esses valores não substituem a medição do build de produção: a Vercel injeta uma toolbar de preview bloqueada pela CSP e envia `X-Robots-Tag: noindex`, reduzindo Best Practices e SEO nesse ambiente. Por isso, o gate de release usa o build de produção controlado e registra separadamente o comportamento do preview.

Relatórios, comandos e limitações estão em [`openspec/changes/build-engineering-lab-portfolio/evidence`](openspec/changes/build-engineering-lab-portfolio/evidence/). Capturas, traces, artefatos temporários e o contexto privado em `docs/` não fazem parte do repositório.
