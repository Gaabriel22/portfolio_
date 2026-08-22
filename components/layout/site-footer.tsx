import { portfolioContent } from '@/content'

export function SiteFooter() {
  const { profile } = portfolioContent

  return (
    <footer className="border-border-subtle text-muted mx-auto grid w-full max-w-(--content-max) grid-cols-[1fr_auto_1fr] items-center gap-8 border-t px-(--space-page) py-8 font-mono text-xs [contain-intrinsic-size:auto_10rem] [content-visibility:auto] max-md:grid-cols-1 max-md:gap-3 md:[contain-intrinsic-size:auto_7rem]">
      <p className="m-0">{profile.name}</p>
      <p className="m-0 text-center max-md:text-left">{profile.role}</p>
      <a
        className="hover:text-foreground justify-self-end py-3 no-underline transition-colors duration-(--duration-fast) max-md:justify-self-start"
        href="#perfil"
      >
        Voltar ao início
      </a>
    </footer>
  )
}
