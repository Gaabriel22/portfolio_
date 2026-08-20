import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { StaticTechnologyGraph } from '@/components/graph/static-technology-graph'
import { ExperienceSection } from '@/components/sections/experience-section'
import { EngineeringSequence } from '@/components/sections/engineering-sequence'
import { Hero } from '@/components/sections/hero'
import { RevealGate } from '@/components/motion/reveal-gate'
import { ProfessionalNarrative } from '@/components/sections/professional-narrative'
import { SelectedWorkSection } from '@/components/sections/selected-work-section'
import { ShellMap } from '@/components/sections/shell-map'
import { SkipLink } from '@/components/ui/skip-link'

export default function Home() {
  return (
    <div className="relative isolate min-h-dvh">
      <SkipLink />
      <SiteHeader />
      <main className="outline-none" id="conteudo-principal" tabIndex={-1}>
        <Hero />
        <ProfessionalNarrative />
        <StaticTechnologyGraph />
        <ExperienceSection />
        <SelectedWorkSection />
        <EngineeringSequence />
        <ShellMap />
      </main>
      <RevealGate />
      <SiteFooter />
    </div>
  )
}
