import { portfolioContent } from '@/content'

const monthNames = [
  'jan',
  'fev',
  'mar',
  'abr',
  'mai',
  'jun',
  'jul',
  'ago',
  'set',
  'out',
  'nov',
  'dez',
] as const

function formatDate(value: string) {
  if (value === 'presente') return 'agora'

  const [year, month] = value.split('-')
  return `${monthNames[Number(month) - 1]} ${year}`
}

export function ExperienceSection() {
  const { experience, education } = portfolioContent
  const orderedExperience = [...experience].sort((a, b) =>
    b.start.localeCompare(a.start),
  )

  return (
    <section
      className="mx-auto w-full max-w-(--content-max) px-(--space-page) py-(--space-section) [contain-intrinsic-size:auto_138rem] [content-visibility:auto] lg:[contain-intrinsic-size:auto_120rem]"
      id="experiencia"
      aria-labelledby="experience-title"
    >
      <div className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-[clamp(3rem,9vw,10rem)] max-lg:grid-cols-1">
        <div data-reveal="heading">
          <h2
            className="m-0 max-w-[12ch] text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.95] font-medium tracking-[-0.06em]"
            id="experience-title"
          >
            Engenharia construída em contexto real.
          </h2>
        </div>

        <div
          className="border-border border-t"
          data-reveal="content"
          data-reveal-order="1"
        >
          {orderedExperience.map((item, index) => (
            <article
              className="border-border-subtle grid grid-cols-[minmax(8rem,0.5fr)_minmax(0,1.5fr)] gap-8 border-b py-[clamp(2rem,5vw,4rem)] max-md:grid-cols-1 max-md:gap-5"
              key={item.id}
              aria-labelledby={`${item.id}-title`}
            >
              <div className="text-muted font-mono text-xs leading-6">
                <p className="text-accent m-0">0{index + 1}</p>
                <p className="mt-2 mb-0">
                  <time dateTime={item.start}>{formatDate(item.start)}</time>
                  <span aria-hidden="true"> / </span>
                  <time
                    dateTime={item.end === 'presente' ? undefined : item.end}
                  >
                    {formatDate(item.end)}
                  </time>
                </p>
              </div>

              <div>
                <h3
                  className="m-0 text-[clamp(1.5rem,2.6vw,2.5rem)] leading-tight font-medium tracking-[-0.035em]"
                  id={`${item.id}-title`}
                >
                  {item.role}
                </h3>
                <p className="text-muted mt-2 mb-0 text-base">
                  {item.organization}
                  {item.contract ? ` / ${item.contract}` : ''}
                </p>
                <p className="mt-6 mb-0 max-w-(--measure) text-lg leading-8">
                  {item.summary}
                </p>
                <ul className="text-muted mt-7 grid list-none gap-3 p-0">
                  {item.capabilities.map((capability) => (
                    <li
                      className="grid grid-cols-[1rem_1fr] gap-3 leading-7"
                      key={capability}
                    >
                      <span
                        className="bg-accent mt-[0.7rem] h-px"
                        aria-hidden="true"
                      />
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>
                {item.confidentialityNote ? (
                  <p className="border-border text-muted mt-7 mb-0 border-l pl-4 font-mono text-xs leading-5">
                    {item.confidentialityNote}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>

      <div
        className="mt-(--space-section) grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-[clamp(3rem,9vw,10rem)] max-lg:grid-cols-1"
        data-reveal="system"
      >
        <h3 className="m-0 text-[clamp(1.75rem,3vw,3rem)] leading-tight font-medium tracking-[-0.04em]">
          Formação aplicada
        </h3>
        <ul className="border-border m-0 list-none border-t p-0">
          {education.map((item) => (
            <li
              className="border-border-subtle grid grid-cols-[minmax(9rem,0.65fr)_minmax(0,1.35fr)] gap-5 border-b py-5 max-sm:grid-cols-1 max-sm:gap-1"
              key={item.id}
            >
              <span className="text-muted font-mono text-xs leading-6">
                {item.institution}
              </span>
              <span>
                {item.credential}
                {item.completion ? ` / ${item.completion}` : ''}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
