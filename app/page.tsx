import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { ShellIntro } from '@/components/sections/shell-intro'
import { SkipLink } from '@/components/ui/skip-link'

export default function Home() {
  return (
    <div className="relative isolate min-h-dvh">
      <SkipLink />
      <SiteHeader />
      <main className="outline-none" id="conteudo-principal" tabIndex={-1}>
        <ShellIntro />
      </main>
      <SiteFooter />
    </div>
  )
}
