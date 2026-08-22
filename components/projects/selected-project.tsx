import type { Project } from '@/content'

import { ProjectSystemEvidence } from './project-system-evidence'

const typeLabels: Record<Project['type'], string> = {
  product: 'Produto autoral',
  'backend-foundation': 'Fundação de backend',
  'fictional-concept': 'Conceito fictício',
}

type SelectedProjectProps = {
  index: number
  project: Project
}

export function SelectedProject({ index, project }: SelectedProjectProps) {
  const titleId = `${project.id}-title`
  const summaryId = `${project.id}-summary`
  const disclosureId = `${project.id}-disclosure`
  const describedBy = project.fictionDisclosure
    ? `${summaryId} ${disclosureId}`
    : summaryId

  return (
    <article
      className="border-border border-t py-[clamp(4rem,10vw,8rem)]"
      id={project.id}
      aria-labelledby={titleId}
      aria-describedby={describedBy}
      data-selected-project={project.id}
    >
      <div
        className="grid grid-cols-[minmax(8rem,0.35fr)_minmax(0,1.65fr)] gap-[clamp(2rem,6vw,7rem)] max-md:grid-cols-1 max-md:gap-6"
        data-reveal="content"
      >
        <div className="font-mono text-xs leading-6">
          <p className="text-accent m-0">0{index + 1}</p>
          <p className="text-muted mt-2 mb-0 tracking-[0.06em] uppercase">
            {typeLabels[project.type]}
          </p>
        </div>

        <div>
          <h3
            className="m-0 max-w-[14ch] text-[clamp(2.5rem,6vw,6rem)] leading-[0.92] font-medium tracking-[-0.065em]"
            id={titleId}
          >
            {project.name}
          </h3>
          <p
            className="text-muted mt-8 mb-0 max-w-(--measure) text-[clamp(1.125rem,1.8vw,1.5rem)] leading-[1.6]"
            id={summaryId}
          >
            {project.summary}
          </p>
          {project.fictionDisclosure ? (
            <p
              className="border-accent text-foreground mt-8 mb-0 max-w-(--measure) border-l-2 pl-5 text-sm leading-6"
              id={disclosureId}
            >
              <strong className="text-accent mr-2 font-mono text-xs tracking-[0.06em] uppercase">
                Escopo fictício
              </strong>
              {project.fictionDisclosure}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-[clamp(3rem,7vw,6rem)]">
        <ProjectSystemEvidence project={project} />
      </div>

      <div className="mt-[clamp(3rem,7vw,6rem)] grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-[clamp(3rem,8vw,8rem)] max-lg:grid-cols-1">
        <div className="grid content-start gap-10">
          <div>
            <h4
              className="text-accent m-0 font-mono text-xs tracking-[0.08em] uppercase"
              id={`${project.id}-problem-title`}
            >
              Problema
            </h4>
            <p className="mt-4 mb-0 text-lg leading-8">{project.problem}</p>
          </div>
          <div>
            <h4
              className="text-accent m-0 font-mono text-xs tracking-[0.08em] uppercase"
              id={`${project.id}-role-title`}
            >
              Papel
            </h4>
            <p className="mt-4 mb-0 text-lg leading-8">{project.role}</p>
          </div>
        </div>

        <div>
          <dl className="border-border m-0 border-t">
            <div className="border-border-subtle grid grid-cols-[minmax(8rem,0.4fr)_minmax(0,1.6fr)] gap-6 border-b py-6 max-sm:grid-cols-1 max-sm:gap-3">
              <dt className="text-muted font-mono text-xs tracking-[0.06em] uppercase">
                Arquitetura
              </dt>
              <dd className="m-0 leading-7">{project.architecture}</dd>
            </div>
            <div className="border-border-subtle grid grid-cols-[minmax(8rem,0.4fr)_minmax(0,1.6fr)] gap-6 border-b py-6 max-sm:grid-cols-1 max-sm:gap-3">
              <dt className="text-muted font-mono text-xs tracking-[0.06em] uppercase">
                Decisão-chave
              </dt>
              <dd className="m-0 leading-7">{project.decision}</dd>
            </div>
          </dl>

          <div className="mt-10">
            <h4
              className="text-muted m-0 font-mono text-xs tracking-[0.06em] uppercase"
              id={`${project.id}-stack-title`}
            >
              Stack usada
            </h4>
            <ul className="mt-4 flex list-none flex-wrap gap-2 p-0">
              {project.technologies.map((technology) => (
                <li
                  className="border-border bg-canvas px-3 py-2 font-mono text-xs"
                  key={technology}
                >
                  {technology}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-[clamp(3rem,7vw,6rem)] grid grid-cols-[minmax(0,1.25fr)_minmax(14rem,0.75fr)] gap-[clamp(2rem,6vw,6rem)] max-lg:grid-cols-1">
        <div>
          <h4
            className="text-muted m-0 font-mono text-xs tracking-[0.06em] uppercase"
            id={`${project.id}-evidence-title`}
          >
            Resultado verificado
          </h4>
          <ul className="border-border mt-5 grid list-none border-t p-0 sm:grid-cols-2">
            {project.evidence.map((evidence) => (
              <li
                className="border-border-subtle border-b p-5 sm:odd:border-r"
                data-project-evidence={evidence.id}
                key={evidence.id}
              >
                <span className="text-muted block text-sm">
                  {evidence.label}
                </span>
                <strong className="mt-3 block text-[clamp(1.25rem,2vw,1.75rem)] leading-tight font-medium">
                  {evidence.value}
                </strong>
                <span className="text-muted mt-3 block text-sm leading-6">
                  {evidence.context}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label={`Links públicos de ${project.name}`}>
          <p className="text-muted m-0 font-mono text-xs tracking-[0.06em] uppercase">
            Verificação pública
          </p>
          <ul className="mt-5 grid list-none gap-3 p-0">
            {project.links.map((link) => (
              <li key={link.id}>
                <a
                  className="border-border hover:border-accent hover:bg-surface-raised inline-flex min-h-12 w-full items-center justify-between gap-5 border px-4 py-3 font-mono text-sm no-underline transition-[border-color,background-color] duration-(--duration-fast)"
                  href={link.href}
                  rel={link.openInNewTab ? 'noopener noreferrer' : undefined}
                  target={link.openInNewTab ? '_blank' : undefined}
                >
                  <span>{link.label}</span>
                  <span className="text-accent" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </article>
  )
}
