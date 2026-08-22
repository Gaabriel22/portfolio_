import { portfolioContent } from '@/content'

const stages = [
  ['01', 'Contexto', 'mapear'],
  ['02', 'Sistema', 'implementar'],
  ['03', 'Qualidade', 'verificar'],
] as const

export function Hero() {
  const { profile } = portfolioContent
  const email = profile.links.find((link) => link.kind === 'email')

  if (!email) throw new Error('The portfolio profile requires an email link')

  return (
    <section
      className="mx-auto grid min-h-[calc(100dvh-4.5rem)] w-full max-w-(--content-max) grid-cols-[minmax(0,1.2fr)_minmax(22rem,0.8fr)] items-center gap-[clamp(3rem,8vw,9rem)] px-(--space-page) py-[clamp(4rem,10vh,8rem)] max-lg:grid-cols-1 max-lg:items-start"
      id="perfil"
      aria-labelledby="hero-title"
    >
      <div className="max-w-264">
        <p className="text-accent mb-6 font-mono text-[clamp(0.75rem,1vw,0.875rem)] leading-6 font-semibold tracking-[0.12em] uppercase">
          {profile.role}
        </p>
        <h1
          className="m-0 max-w-[11ch] text-[clamp(4rem,10vw,9.5rem)] leading-[0.82] font-semibold tracking-[-0.075em] text-balance max-md:text-[clamp(3.75rem,19vw,7rem)]"
          id="hero-title"
        >
          {profile.name}
        </h1>
        <p className="text-muted mt-[clamp(2rem,4vw,3.5rem)] max-w-[58ch] text-[clamp(1.125rem,1.7vw,1.375rem)] leading-[1.6] text-pretty">
          {profile.proposition}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            className="bg-accent-solid text-foreground inline-flex min-h-12 items-center justify-center rounded-(--radius-control) px-5 font-mono text-sm font-semibold no-underline transition-transform duration-150 ease-out hover:-translate-y-0.5 active:translate-y-0"
            href="#projetos"
          >
            {profile.workIntent}
          </a>
          <a
            className="border-border bg-surface text-foreground hover:border-accent inline-flex min-h-12 items-center justify-center rounded-(--radius-control) border px-5 font-mono text-sm font-semibold no-underline transition-[transform,border-color] duration-150 ease-out hover:-translate-y-0.5 active:translate-y-0"
            href="#contato"
          >
            {profile.contactIntent}
          </a>
        </div>
      </div>

      <div
        className="border-border relative aspect-4/5 w-full max-w-md justify-self-end border bg-[linear-gradient(145deg,rgb(112_160_255/0.08),transparent_48%)] [contain-intrinsic-size:auto_35rem] [content-visibility:auto] max-lg:mt-2 max-lg:w-[min(82vw,28rem)] max-lg:justify-self-end"
        data-engineering-instrument
        aria-hidden="true"
      >
        <div className="border-border-subtle text-muted absolute inset-x-0 top-0 flex items-center justify-between border-b px-4 py-3 font-mono text-[0.6875rem] tracking-[0.08em] uppercase">
          <span>fullstack.delivery</span>
          <span>01 / 03</span>
        </div>

        <div className="bg-border absolute top-[18%] bottom-[14%] left-1/2 w-px" />
        <ol className="absolute inset-x-[12%] top-[19%] bottom-[12%] m-0 flex list-none flex-col justify-between p-0">
          {stages.map(([index, title, verb], stageIndex) => (
            <li
              className={`border-border bg-canvas relative grid min-h-20 grid-cols-[2.5rem_1fr] items-center border px-3 ${
                stageIndex === 1 ? 'translate-x-[10%]' : 'translate-x-[-6%]'
              }`}
              key={index}
            >
              <span className="text-accent font-mono text-xs">{index}</span>
              <span>
                <strong className="block text-base font-medium">{title}</strong>
                <span className="text-muted font-mono text-[0.6875rem] tracking-[0.08em] uppercase">
                  {verb}
                </span>
              </span>
              <span className="border-accent bg-canvas absolute top-1/2 -right-[calc(10%+0.3rem)] aspect-square w-2 -translate-y-1/2 border" />
            </li>
          ))}
        </ol>

        <p className="text-muted absolute right-4 bottom-3 m-0 font-mono text-[0.6875rem] tracking-[0.08em] uppercase">
          web / api / automação
        </p>
      </div>
    </section>
  )
}
