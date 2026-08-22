# Checkpoint 15 — SEO, AI discovery e dados estruturados

Data: 2026-08-22

## Escopo implementado

- Metadados centralizados com origem canônica `https://gabrielamaral.vercel.app`, título e descrição em português, indexação, Open Graph, Twitter Card, ícone de 64 px e Apple icon de 180 px.
- Imagem social permanente em `/opengraph-image`, gerada estaticamente pelo Next.js em 1200 × 630 e inspecionada visualmente em `artifacts/checkpoint-15-social-card.png` (artefato ignorado pelo Git).
- `robots.txt` permite `*` e, explicitamente, `OAI-SearchBot`; `sitemap.xml` contém somente a homepage canônica.
- JSON-LD server-rendered em um único `@graph`, com IDs estáveis para `Person`, `WebSite`, `ProfilePage` e um `CreativeWork` por projeto público habilitado.
- Cada `CreativeWork` aponta para a âncora visível do projeto. Projetos desabilitados são removidos tanto do grafo quanto de `ProfilePage.hasPart`.
- Serialização de JSON-LD escapa `<` como `\u003c`; e-mail, dados privados, resultados inventados e propriedades desconhecidas não são publicados.

## Conteúdo people-first e decisão sobre GEO

A revisão não encontrou necessidade de texto novo. A identidade, a proposição, o escopo full stack e os resumos dos projetos já são conteúdo visível, direto e compreensível quando extraído isoladamente. Nenhuma cópia escondida ou duplicada foi adicionada.

Não existe schema especial para IA neste projeto e nenhum `llms.txt` foi criado. Essa decisão segue a orientação oficial do Google de que recursos de IA usam os fundamentos normais de SEO, não exigem marcação especial e não usam `llms.txt`. A permissão explícita do `OAI-SearchBot` segue a orientação pública da OpenAI para descoberta no ChatGPT Search.

Referências oficiais consultadas:

- [Google — AI features and your website](https://developers.google.com/search/docs/appearance/ai-features)
- [Google — Optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Google — ProfilePage structured data](https://developers.google.com/search/docs/appearance/structured-data/profile-page)
- [Google — General structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)
- [OpenAI — Publishers and Developers FAQ](https://help.openai.com/en/articles/12627856-publishers-and-developers-faq)
- [Schema.org — Markup Validator](https://schema.org/docs/validator.html)

## Validação concluída

| Gate                     | Resultado                                                                                                             |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| `npm run format:check`   | passou                                                                                                                |
| `npm run lint`           | passou                                                                                                                |
| `npm run typecheck`      | passou                                                                                                                |
| `npm run test`           | 16 arquivos, 50 testes aprovados                                                                                      |
| Testes unitários focados | 2 arquivos, 8 testes aprovados                                                                                        |
| Playwright SEO focado    | 15/15 em Chromium, Firefox, WebKit, mobile e reduced motion                                                           |
| `npm run test:e2e`       | 79 aprovados, 61 pulos intencionais, 0 falhas                                                                         |
| `npm run build`          | passou; `/`, `/robots.txt`, `/sitemap.xml`, `/opengraph-image`, `/icon` e `/apple-icon` prerenderizados estaticamente |
| Inspeção do card social  | aprovada em 1200 × 630                                                                                                |
| Lighthouse SEO           | 100 / 100 / 100 em três relatórios JSON independentes                                                                 |
| Playwright em produção   | 3/3: crawler sem JavaScript, rotas de descoberta/imagens e JSON-LD server-rendered                                    |
| Lighthouse SEO produção  | 100 em `https://gabrielamaral.vercel.app/`; crawlability, canonical e robots aprovados                                |
| Schema.org produção      | 0 erros e 0 avisos no Markup Validator por URL                                                                        |

O teste automatizado cobre origem canônica, metadata social, rotas de descoberta, acesso sem JavaScript com user-agent `OAI-SearchBot`, imagens permanentes, IDs e relações do JSON-LD, paridade com projetos visíveis, exclusão de projeto desabilitado e escape de conteúdo semelhante a markup.

## Links públicos

- GitHub do perfil e três repositórios: abertos com sucesso no navegador de produção.
- Atlasia: aberta com sucesso após redirecionamento para `/pt-BR`.
- LinkedIn: o navegador automatizado recebeu o bloqueio anti-bot do serviço, mas o destino público foi confirmado pelo índice de busca como o perfil correto de Gabriel Amaral. Não foi encontrado link público quebrado.
- Âncoras internas, `mailto:`, canonical, `robots.txt`, `sitemap.xml`, Open Graph, favicon e Apple icon foram conferidos sobre a origem canônica implantada, sem metadata temporária ou referência a localhost.

## Limitações honestas e gates pendentes

- O Schema.org Markup Validator processou a URL de produção pela interface oficial e retornou 0 erros e 0 avisos para o grafo publicado.
- O Google Rich Results Test foi tentado pela URL e pela interface oficial, mas retornou "Ocorreu um erro" e bloqueou a interação automatizada. A tarefa 15.7 permanece aberta até uma execução manual bem-sucedida. `ProfilePage` está no escopo suportado pelo Google, mas nenhum rich result é prometido.
- O gate revelou que `preset: "perf"` excluía Accessibility, Best Practices e SEO enquanto o LHCI tentava exigir notas para essas categorias. O preset foi removido. O orquestrador LHCI ainda encontra um `EPERM` do `chrome-launcher` ao apagar o perfil temporário no Windows, depois que a auditoria termina. Para não perder evidência, três execuções diretas gravaram relatórios JSON íntegros e confirmaram SEO 100 em todas elas; crawlability, canonical e robots passaram em 3/3.
- As três execuções completas usadas como diagnóstico registraram Performance 88, 86 e 85. Esses números não atendem ainda ao orçamento final e serão tratados no checkpoint 17; não afetam a conclusão específica de SEO 100 deste checkpoint.
- A validação de produção foi executada depois do deploy do commit `be8dc88`. As tarefas 15.8 e 15.10 estão concluídas; somente 15.7 permanece aberta por causa do erro operacional do Google Rich Results Test.

## Limite do diff

O commit de implementação contém somente configuração e renderização de SEO/schema, correção do gate Lighthouse, rotas de descoberta, imagens de identidade, âncoras de projetos, testes e evidência. Este complemento altera apenas o checklist e a evidência de produção. `docs/` continua privado e não rastreado.
