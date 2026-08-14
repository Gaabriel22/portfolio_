import { portfolioContent } from '@/content'

const sections = [
  {
    id: 'stack',
    title: 'Stack conectada',
    description:
      'Tecnologias organizadas pelas relações que sustentam o produto.',
  },
  {
    id: 'experiencia',
    title: 'Experiência',
    description:
      'Contexto, decisões e impacto em sistemas que operam no mundo real.',
  },
  {
    id: 'projetos',
    title: 'Projetos',
    description:
      'Implementações selecionadas pelo raciocínio técnico, sem vitrines vazias.',
  },
  {
    id: 'contato',
    title: 'Contato',
    description: 'Uma conversa direta sobre produto, arquitetura e execução.',
  },
] as const

export function ShellIntro() {
  const { profile } = portfolioContent

  return (
    <>
      <section
        className="mx-auto grid min-h-[calc(100dvh-4.5rem)] w-full max-w-[var(--content-max)] grid-cols-[minmax(0,1.4fr)_minmax(16rem,0.6fr)] items-end gap-[clamp(3rem,8vw,10rem)] px-[var(--space-page)] py-[clamp(5rem,12vh,10rem)] max-md:min-h-0 max-md:grid-cols-1 max-md:items-start max-md:pb-[clamp(4rem,9vh,7rem)]"
        id="perfil"
        aria-labelledby="shell-title"
      >
        <div className="max-w-[66rem]">
          <p className="text-accent mb-6 font-mono text-[clamp(0.75rem,1vw,0.875rem)] leading-6 font-semibold tracking-[0.12em] uppercase">
            {profile.role}
          </p>
          <h1
            className="m-0 max-w-[12ch] text-[clamp(4rem,11vw,10rem)] leading-[0.82] font-semibold tracking-[-0.075em] text-balance max-md:text-[clamp(3.75rem,19vw,7rem)]"
            id="shell-title"
          >
            {profile.name}
          </h1>
          <p className="text-muted mt-[clamp(2rem,5vw,4rem)] max-w-[var(--measure)] text-[clamp(1.125rem,2vw,1.5rem)] leading-[1.55] text-pretty">
            {profile.proposition}
          </p>
        </div>

        <div
          className="border-border relative aspect-square min-w-0 border bg-[linear-gradient(135deg,rgb(112_160_255/0.07),transparent_62%)] max-md:ml-auto max-md:w-[min(72vw,22rem)]"
          data-engineering-instrument
          aria-hidden="true"
        >
          <span className="bg-border absolute inset-x-[12%] top-1/2 h-px" />
          <span className="bg-border absolute inset-y-[12%] left-1/2 w-px" />
          <span className="border-accent bg-canvas absolute top-1/2 left-1/2 aspect-square w-3 -translate-1/2 border-2" />
          <span className="text-muted absolute right-4 bottom-4 font-mono text-[0.6875rem] tracking-[0.08em] uppercase">
            interface / sistema
          </span>
        </div>
      </section>

      <section
        className="mx-auto w-full max-w-[var(--content-max)] px-[var(--space-page)] py-[var(--space-section)]"
        aria-labelledby="shell-map-title"
      >
        <h2
          className="mb-[clamp(3rem,8vw,7rem)] max-w-[12ch] text-[clamp(2.5rem,6vw,5.5rem)] leading-[0.95] font-medium tracking-[-0.06em]"
          id="shell-map-title"
        >
          Estrutura do portfólio
        </h2>
        <ol className="border-border m-0 list-none border-t p-0">
          {sections.map((section) => (
            <li
              className="border-border-subtle grid grid-cols-[minmax(12rem,0.7fr)_minmax(0,1.3fr)] gap-8 border-b py-[clamp(1.75rem,4vw,3rem)] max-md:grid-cols-1 max-md:gap-3"
              id={section.id}
              key={section.id}
            >
              <h3 className="text-[clamp(1.25rem,2vw,1.75rem)] leading-tight font-medium tracking-[-0.025em]">
                {section.title}
              </h3>
              <p className="text-muted max-w-[var(--measure)] leading-7">
                {section.description}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </>
  )
}
