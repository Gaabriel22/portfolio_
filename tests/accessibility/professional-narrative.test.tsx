import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ExperienceSection } from '@/components/sections/experience-section'
import { ProfessionalNarrative } from '@/components/sections/professional-narrative'

describe('professional narrative and experience', () => {
  it('renders the accepted full-stack scope as server content', () => {
    render(<ProfessionalNarrative />)

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Frontend, backend e integrações na mesma entrega.',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Atuo do entendimento do problema e da arquitetura ao frontend, backend, integrações e qualidade da entrega.',
      ),
    ).toBeInTheDocument()
    expect(screen.getByText('São Paulo, SP, Brasil')).toBeInTheDocument()
  })

  it('renders experience in reverse chronological order with factual capabilities', () => {
    const { container } = render(<ExperienceSection />)
    const content = container.textContent ?? ''

    expect(content.indexOf('INAC Sistemas')).toBeLessThan(
      content.indexOf('Supermercado Castanha'),
    )
    expect(
      screen.getByText(
        'Campanhas de WhatsApp Business integradas à API da Meta',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Automação de consultas na SEFAZ com planilhas e certificado digital',
      ),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(2)
  })

  it('keeps formation concise and semantically subordinate to experience', () => {
    render(<ExperienceSection />)

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'SaaS, automações e suporte técnico.',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 3, name: 'Formação aplicada' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Análise e Desenvolvimento de Sistemas / 2023'),
    ).toBeInTheDocument()
  })
})
