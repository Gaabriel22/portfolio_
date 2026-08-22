import type { TrustedExternalLink } from '@/content'
import { portfolioContent } from '@/content'

const contactTopics = [
  'Aplicação web',
  'API e integração',
  'Automação e IA',
] as const

const visibleLinkLabels = {
  email: 'E-mail',
  linkedin: 'LinkedIn',
  github: 'GitHub',
} as const

function isSocialLink(
  link: TrustedExternalLink,
): link is TrustedExternalLink & { kind: 'linkedin' | 'github' } {
  return link.kind === 'linkedin' || link.kind === 'github'
}

export function ContactSection() {
  const { profile } = portfolioContent
  const email = profile.links.find((link) => link.kind === 'email')
  const socialLinks = profile.links.filter(isSocialLink)

  if (!email) throw new Error('The portfolio profile requires an email link')

  const emailAddress = email.href.replace('mailto:', '')

  return (
    <section
      className="border-border relative isolate overflow-hidden border-y [contain-intrinsic-size:auto_61rem] [content-visibility:auto] lg:[contain-intrinsic-size:auto_56rem]"
      id="contato"
      aria-labelledby="contact-title"
    >
      <div className="mx-auto grid min-h-[min(52rem,86dvh)] w-full max-w-(--content-max) grid-cols-[minmax(0,0.82fr)_minmax(24rem,1.18fr)] gap-[clamp(4rem,10vw,11rem)] px-(--space-page) py-(--space-section) max-lg:min-h-0 max-lg:grid-cols-1">
        <div className="self-start">
          <h2
            className="m-0 max-w-[10ch] text-[clamp(3rem,7vw,7.5rem)] leading-[0.88] font-medium tracking-[-0.075em] text-balance"
            id="contact-title"
          >
            Precisa de uma aplicação, integração ou automação?
          </h2>
          <p className="text-muted mt-8 mb-0 max-w-152 text-[clamp(1.0625rem,1.5vw,1.25rem)] leading-[1.7]">
            Se o desafio envolve interface, API, dados, operação ou IA, envie o
            contexto por e-mail ou fale comigo no LinkedIn. Nenhum dado é
            enviado por este site.
          </p>
        </div>

        <div className="grid self-end" data-contact-routes>
          <div className="border-border relative border-r pb-[clamp(3rem,7vw,6rem)]">
            <p className="text-muted m-0 font-mono text-xs tracking-[0.06em] uppercase">
              Tipos de desafio
            </p>
            <ul
              className="mt-8 grid list-none gap-7 p-0"
              aria-label="Assuntos para a conversa"
            >
              {contactTopics.map((topic) => (
                <li
                  className="grid grid-cols-[auto_minmax(2rem,1fr)_auto] items-center gap-4"
                  key={topic}
                >
                  <span className="font-mono text-sm">{topic}</span>
                  <span
                    className="border-border-subtle border-t"
                    aria-hidden="true"
                  />
                  <span
                    className="border-accent bg-canvas -mr-1 size-2 border"
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Formas de contato">
            <a
              className="border-border hover:bg-surface-raised group grid min-h-36 grid-cols-[1fr_auto] items-end gap-6 border border-r-0 p-[clamp(1.25rem,3vw,2rem)] no-underline transition-[background-color,transform] duration-(--duration-fast) hover:-translate-y-0.5 active:translate-y-0 max-sm:min-h-32"
              href={email.href}
            >
              <span className="min-w-0">
                <span className="text-accent block font-mono text-xs tracking-[0.06em] uppercase">
                  {visibleLinkLabels.email}
                </span>{' '}
                <span className="mt-4 block text-[clamp(1.15rem,2.2vw,2rem)] leading-tight font-medium tracking-tight wrap-anywhere">
                  {emailAddress}
                </span>
              </span>
              <span
                className="text-accent text-2xl transition-transform duration-(--duration-fast) group-hover:translate-x-1"
                aria-hidden="true"
              >
                →
              </span>
            </a>

            <ul className="m-0 grid list-none grid-cols-2 p-0 max-sm:grid-cols-1">
              {socialLinks.map((link) => (
                <li
                  className="border-border border-b sm:border-r"
                  key={link.id}
                >
                  <a
                    className="hover:bg-surface-raised flex min-h-16 items-center justify-between gap-5 px-5 py-4 font-mono text-sm no-underline transition-colors duration-(--duration-fast)"
                    href={link.href}
                    rel="noopener noreferrer"
                    target="_blank"
                    aria-label={link.label}
                  >
                    <span>{visibleLinkLabels[link.kind]}</span>
                    <span className="text-accent" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </section>
  )
}
