import type { Project } from '@/content'

type ProjectSystemEvidenceProps = {
  project: Project
}

function AtlasiaEvidence() {
  const stages = [
    ['01', 'Dados versionados', '250 países'],
    ['02', 'Índice bilíngue', 'busca + filtros'],
    ['03', 'Rota localizada', 'perfil indexável'],
  ] as const

  return (
    <div className="grid min-h-96 grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] max-md:grid-cols-1">
      <div className="border-border-subtle flex flex-col justify-between border-r p-[clamp(1.5rem,4vw,3rem)] max-md:border-r-0 max-md:border-b">
        <p className="text-accent m-0 font-mono text-xs tracking-[0.08em] uppercase">
          Catalog.dataset
        </p>
        <p className="m-0 text-[clamp(4rem,9vw,8rem)] leading-none font-medium tracking-[-0.08em]">
          250
        </p>
        <p className="text-muted m-0 max-w-44 leading-6">
          registros geográficos tratados como produto editorial.
        </p>
      </div>

      <ol className="m-0 grid list-none content-center gap-0 p-[clamp(1.5rem,4vw,3rem)]">
        {stages.map(([index, title, output], stageIndex) => (
          <li
            className="border-border-subtle relative grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-4 border-b py-6 first:border-t max-sm:grid-cols-[2.5rem_1fr]"
            key={index}
          >
            <span className="text-accent font-mono text-xs">{index}</span>
            <strong className="font-medium">{title}</strong>
            <span className="text-muted text-right font-mono text-xs max-sm:col-start-2 max-sm:text-left">
              {output}
            </span>
            {stageIndex < stages.length - 1 ? (
              <span
                className="bg-accent absolute h-4 w-px translate-x-5 translate-y-10"
                aria-hidden="true"
              />
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  )
}

function BoilerplateEvidence() {
  const boundaries = [
    ['Entrada', 'Fastify'],
    ['Aplicação', 'NestJS'],
    ['Domínio', 'limites testados'],
    ['Porta de dados', 'Prisma'],
    ['Persistência', 'PostgreSQL'],
  ] as const

  return (
    <div className="min-h-96 p-[clamp(1.5rem,4vw,3rem)]">
      <div className="flex items-center justify-between gap-6">
        <p className="text-accent m-0 font-mono text-xs tracking-[0.08em] uppercase">
          Dependency.rules
        </p>
        <p className="text-muted m-0 text-right font-mono text-xs">
          arquitetura como gate
        </p>
      </div>

      <ol className="mt-[clamp(3rem,7vw,6rem)] grid list-none grid-cols-5 p-0 max-lg:grid-cols-1">
        {boundaries.map(([boundary, technology], index) => (
          <li
            className="border-border relative grid min-h-36 place-content-center border p-4 text-center max-lg:min-h-24 max-lg:border-b-0 max-lg:last:border-b"
            key={boundary}
          >
            <span className="text-muted font-mono text-[0.6875rem] tracking-[0.06em] uppercase">
              {boundary}
            </span>
            <strong className="mt-2 font-medium">{technology}</strong>
            {index < boundaries.length - 1 ? (
              <span
                className="bg-accent text-canvas absolute top-1/2 right-[-0.55rem] z-10 grid size-4 -translate-y-1/2 place-items-center text-[0.625rem] max-lg:top-auto max-lg:bottom-[-0.55rem] max-lg:left-1/2 max-lg:-translate-x-1/2 max-lg:translate-y-0"
                aria-hidden="true"
              >
                →
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  )
}

function FaroEvidence() {
  const stages = [
    ['Contexto', 'narrativa de conversão', '100% conteúdo demonstrativo'],
    ['Interação', 'simulador responsivo', 'progressive enhancement'],
    ['Ação', 'contato sem persistência', 'zero dado armazenado'],
  ] as const

  return (
    <div className="grid min-h-96 grid-cols-[minmax(0,1.2fr)_minmax(15rem,0.8fr)] max-lg:grid-cols-1">
      <ol className="m-0 grid list-none content-center gap-4 p-[clamp(1.5rem,4vw,3rem)]">
        {stages.map(([stage, title, constraint], index) => (
          <li
            className="border-border-subtle bg-canvas grid gap-2 border p-5"
            style={{ width: `${100 - index * 9}%` }}
            key={stage}
          >
            <span className="text-accent font-mono text-[0.6875rem] tracking-[0.06em] uppercase">
              {stage}
            </span>
            <strong className="font-medium">{title}</strong>
            <span className="text-muted text-sm">{constraint}</span>
          </li>
        ))}
      </ol>

      <div className="border-border-subtle flex flex-col justify-between border-l p-[clamp(1.5rem,4vw,3rem)] max-lg:border-t max-lg:border-l-0">
        <p className="text-muted m-0 font-mono text-xs tracking-[0.08em] uppercase">
          Quality.sample
        </p>
        <p className="text-accent my-10 text-[clamp(3rem,7vw,6rem)] leading-none font-medium tracking-[-0.07em]">
          97
        </p>
        <p className="m-0 max-w-52 leading-6">
          Performance de laboratório; demais categorias em 100.
        </p>
      </div>
    </div>
  )
}

export function ProjectSystemEvidence({ project }: ProjectSystemEvidenceProps) {
  return (
    <div
      className="border-border bg-surface m-0 overflow-hidden border"
      data-project-visual={project.id}
    >
      {project.type === 'product' ? <AtlasiaEvidence /> : null}
      {project.type === 'backend-foundation' ? <BoilerplateEvidence /> : null}
      {project.type === 'fictional-concept' ? <FaroEvidence /> : null}
    </div>
  )
}
