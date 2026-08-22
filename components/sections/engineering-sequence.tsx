const engineeringSteps = [
  {
    index: '01',
    eyebrow: 'Dados',
    title: '250 países antes da interface.',
    description:
      'No Atlasia, o conjunto geográfico é versionado localmente antes de alimentar busca, filtros e rotas em português e inglês.',
    details: ['dataset local', 'busca e filtros', 'duas línguas'],
    href: '#atlasia',
    linkLabel: 'Ver arquitetura do Atlasia',
  },
  {
    index: '02',
    eyebrow: 'Arquitetura',
    title: 'Dependências que falham no teste.',
    description:
      'No boilerplate NestJS, testes verificam os limites entre entrada, aplicação, domínio e persistência para impedir acoplamentos indevidos.',
    details: ['Fastify', 'NestJS', 'Prisma'],
    href: '#nestjs-hexagonal-boilerplate',
    linkLabel: 'Ver fundação de backend',
  },
  {
    index: '03',
    eyebrow: 'Qualidade',
    title: 'Três navegadores, uma entrega.',
    description:
      'Vitest cobre regras e componentes; Playwright percorre Chromium, Firefox e WebKit; axe-core e Lighthouse verificam acessibilidade e desempenho.',
    details: ['Vitest', 'Playwright', 'Lighthouse'],
    href: '#projetos',
    linkLabel: 'Comparar resultados dos projetos',
  },
  {
    index: '04',
    eyebrow: 'Integração',
    title: 'Contratos visíveis entre serviços.',
    description:
      'OpenAPI descreve interfaces HTTP, Prisma tipa o acesso aos dados e Docker reproduz a infraestrutura usada no desenvolvimento.',
    details: ['OpenAPI', 'Prisma', 'Docker'],
    href: '#contato',
    linkLabel: 'Conversar sobre uma integração',
  },
] as const

export function EngineeringSequence() {
  return (
    <section
      className="group/story py-(--space-section) [contain-intrinsic-size:auto_167rem] [content-visibility:auto] lg:[contain-intrinsic-size:auto_194rem]"
      aria-labelledby="engineering-sequence-title"
      data-horizontal-story
    >
      <div className="mx-auto w-full max-w-(--content-max) px-(--space-page)">
        <p className="text-accent mb-5 font-mono text-xs tracking-[0.08em] uppercase">
          Decisões em uso / 04 exemplos
        </p>
        <h2
          className="m-0 max-w-[10ch] text-[clamp(2.75rem,7vw,7rem)] leading-[0.9] font-medium tracking-[-0.07em]"
          id="engineering-sequence-title"
        >
          Dados, arquitetura, testes e integração.
        </h2>
      </div>

      <div
        className="relative mt-[clamp(5rem,10vw,9rem)] group-data-[horizontal-state=ready]/story:h-dvh group-data-[horizontal-state=ready]/story:min-h-168 group-data-[horizontal-state=ready]/story:overflow-hidden"
        data-horizontal-stage
      >
        <ol
          className="mx-auto grid w-full max-w-(--content-max) list-none gap-0 px-(--space-page) group-data-[horizontal-state=ready]/story:flex group-data-[horizontal-state=ready]/story:h-full group-data-[horizontal-state=ready]/story:w-max group-data-[horizontal-state=ready]/story:max-w-none group-data-[horizontal-state=ready]/story:px-0 group-data-[horizontal-state=ready]/story:will-change-transform"
          data-horizontal-track
        >
          {engineeringSteps.map((step, index) => (
            <li
              className="border-border relative grid min-h-112 content-center border-t py-[clamp(4rem,9vw,8rem)] group-data-[horizontal-state=ready]/story:h-dvh group-data-[horizontal-state=ready]/story:min-h-168 group-data-[horizontal-state=ready]/story:w-[82vw] group-data-[horizontal-state=ready]/story:shrink-0 group-data-[horizontal-state=ready]/story:border-t-0 group-data-[horizontal-state=ready]/story:border-l group-data-[horizontal-state=ready]/story:px-(--space-page) group-data-[horizontal-state=ready]/story:py-24 group-data-[horizontal-state=ready]/story:contain-[layout_paint]"
              data-horizontal-panel
              key={step.index}
            >
              <div className="mx-auto grid w-full max-w-(--content-max) grid-cols-[minmax(8rem,0.42fr)_minmax(0,1.58fr)] items-start gap-[clamp(2rem,7vw,8rem)] max-md:grid-cols-1 max-md:gap-8">
                <div className="font-mono text-xs leading-6">
                  <p className="text-accent m-0 text-[clamp(2rem,4vw,4rem)] leading-none tracking-[-0.06em]">
                    {step.index}
                  </p>
                  <p className="text-muted mt-4 mb-0 tracking-[0.08em] uppercase">
                    {step.eyebrow}
                  </p>
                </div>

                <div className="max-w-4xl">
                  <h3 className="m-0 max-w-[12ch] text-[clamp(2.5rem,6vw,6.5rem)] leading-[0.9] font-medium tracking-[-0.065em]">
                    {step.title}
                  </h3>
                  <p className="text-muted mt-8 mb-0 max-w-(--measure) text-[clamp(1.0625rem,1.6vw,1.35rem)] leading-[1.65]">
                    {step.description}
                  </p>

                  <div className="mt-10 grid gap-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
                    <ul
                      className="m-0 flex list-none flex-wrap gap-x-6 gap-y-3 p-0"
                      aria-label={`Pontos da etapa ${step.index}`}
                    >
                      {step.details.map((detail) => (
                        <li
                          className="text-muted before:bg-accent inline-flex items-center gap-3 font-mono text-xs tracking-[0.06em] uppercase before:h-px before:w-5 before:content-['']"
                          key={detail}
                        >
                          {detail}
                        </li>
                      ))}
                    </ul>

                    <a
                      className="border-border hover:border-accent hover:bg-surface-raised inline-flex min-h-12 items-center justify-between gap-6 border px-4 py-3 font-mono text-sm no-underline transition-[border-color,background-color] duration-(--duration-fast)"
                      href={step.href}
                    >
                      <span>{step.linkLabel}</span>
                      <span className="text-accent" aria-hidden="true">
                        →
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              {index < engineeringSteps.length - 1 ? (
                <span
                  className="border-border-subtle absolute right-0 bottom-8 left-0 hidden border-t group-data-[horizontal-state=ready]/story:block"
                  aria-hidden="true"
                >
                  <span className="bg-accent absolute -top-0.75 right-(--space-page) block size-1.5 rounded-full" />
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
