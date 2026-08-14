import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { Hero } from '@/components/sections/hero'
import { ShellMap } from '@/components/sections/shell-map'
import { SkipLink } from '@/components/ui/skip-link'

export default function Home() {
  return (
    <div className="relative isolate min-h-dvh">
      <SkipLink />
      <SiteHeader />
      <main className="outline-none" id="conteudo-principal" tabIndex={-1}>
        <Hero />
        <ShellMap />
      </main>
      <SiteFooter />
    </div>
  )
}
