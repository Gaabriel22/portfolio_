import { portfolioContent } from '@/content'

const scope = [
  ['01', 'Mapear', 'fluxo, regras e integrações'],
  ['02', 'Implementar', 'interface, API e dados'],
  ['03', 'Verificar', 'testes, acessibilidade e desempenho'],
] as const

export function ProfessionalNarrative() {
  const { profile } = portfolioContent

  return (
    <section
      className="mx-auto grid w-full max-w-(--content-max) grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-[clamp(3rem,9vw,10rem)] px-(--space-page) py-(--space-section) [contain-intrinsic-size:auto_62rem] [content-visibility:auto] max-lg:grid-cols-1 lg:[contain-intrinsic-size:auto_51rem]"
      aria-labelledby="narrative-title"
    >
      <div data-reveal="heading">
        <h2
          className="m-0 max-w-[11ch] text-[clamp(2.75rem,6vw,6rem)] leading-[0.94] font-medium tracking-[-0.06em] text-balance"
          id="narrative-title"
        >
          Frontend, backend e integrações na mesma entrega.
        </h2>
        <p className="text-accent mt-8 font-mono text-xs tracking-[0.08em] uppercase">
          {profile.location}
        </p>
      </div>

      <div className="self-end" data-reveal="content" data-reveal-order="1">
        <div className="text-muted space-y-5 text-[clamp(1.0625rem,1.5vw,1.25rem)] leading-[1.7]">
          {profile.summary.map((paragraph) => (
            <p className="m-0 max-w-(--measure)" key={paragraph}>
              {paragraph}
            </p>
          ))}
        </div>

        <ol className="border-border m-0 mt-[clamp(3rem,7vw,6rem)] list-none border-t p-0">
          {scope.map(([index, action, detail]) => (
            <li
              className="border-border-subtle grid grid-cols-[3rem_minmax(7rem,0.55fr)_minmax(0,1fr)] items-baseline gap-3 border-b py-5 max-sm:grid-cols-[2.5rem_1fr]"
              key={index}
            >
              <span className="text-accent font-mono text-xs">{index}</span>
              <strong className="font-medium">{action}</strong>
              <span className="text-muted max-sm:col-start-2">{detail}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
