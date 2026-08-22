import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { StaticTechnologyGraph } from '@/components/graph/static-technology-graph'
import { ExperienceSection } from '@/components/sections/experience-section'
import { EngineeringSequence } from '@/components/sections/engineering-sequence'
import { ContactSection } from '@/components/sections/contact-section'
import { Hero } from '@/components/sections/hero'
import { RevealGate } from '@/components/motion/reveal-gate'
import { ProfessionalNarrative } from '@/components/sections/professional-narrative'
import { SelectedWorkSection } from '@/components/sections/selected-work-section'
import { SkipLink } from '@/components/ui/skip-link'
import { PortfolioJsonLd } from '@/components/seo/portfolio-json-ld'

export default function Home() {
  return (
    <div className="relative isolate min-h-dvh">
      <PortfolioJsonLd />
      <SkipLink />
      <SiteHeader />
      <main className="outline-none" id="conteudo-principal" tabIndex={-1}>
        <Hero />
        <ProfessionalNarrative />
        <StaticTechnologyGraph />
        <ExperienceSection />
        <SelectedWorkSection />
        <EngineeringSequence />
        <ContactSection />
      </main>
      <RevealGate />
      <SiteFooter />
    </div>
  )
}
