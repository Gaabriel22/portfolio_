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

export function ShellMap() {
  return (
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
  )
}
