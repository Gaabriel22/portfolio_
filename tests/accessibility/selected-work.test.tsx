import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { SelectedWorkSection } from '@/components/sections/selected-work-section'
import { portfolioContent } from '@/content'

describe('selected work', () => {
  it('renders enabled projects in configured order without fabricated images', () => {
    const { container } = render(<SelectedWorkSection />)
    const articles = screen.getAllByRole('article')
    const content = container.textContent ?? ''

    expect(articles).toHaveLength(3)
    expect(content.indexOf('Atlasia')).toBeLessThan(
      content.indexOf('NestJS Hexagonal Boilerplate'),
    )
    expect(content.indexOf('NestJS Hexagonal Boilerplate')).toBeLessThan(
      content.indexOf('Faro Energia'),
    )
    expect(container.querySelector('img, picture')).not.toBeInTheDocument()
    expect(container.querySelectorAll('[data-project-visual]')).toHaveLength(3)
  })

  it('exposes exact evidence, architecture, decisions, and safe public links', () => {
    render(<SelectedWorkSection />)

    expect(screen.getByText('98 / 100 / 100 / 100')).toBeInTheDocument()
    expect(screen.getByText('4 camadas de teste')).toBeInTheDocument()
    expect(
      screen.getByText('LCP 1,44s · TBT 183ms · CLS 0,013'),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Remover dependência de API externa durante a navegação para ganhar previsibilidade, velocidade e resiliência.',
      ),
    ).toBeInTheDocument()

    for (const project of portfolioContent.projects.filter(
      ({ enabled }) => enabled,
    )) {
      for (const link of project.links) {
        const renderedLink = screen.getByRole('link', { name: link.label })
        expect(renderedLink).toHaveAttribute('href', link.href)
        expect(renderedLink).toHaveAttribute('target', '_blank')
        expect(renderedLink).toHaveAttribute('rel', 'noopener noreferrer')
      }
    }
  })

  it('keeps the Faro fiction disclosure visible and associated with its article', () => {
    render(<SelectedWorkSection />)

    const faroArticle = screen
      .getByRole('heading', { level: 3, name: 'Faro Energia' })
      .closest('article')
    expect(faroArticle).not.toBeNull()

    const disclosure = within(faroArticle as HTMLElement).getByText(
      /Projeto fictício de portfólio\./,
    )
    expect(disclosure).toBeVisible()
    expect(faroArticle).toHaveAttribute(
      'aria-describedby',
      expect.stringContaining(disclosure.id),
    )
  })

  it('removes a disabled project and its layout slot', () => {
    const projects = portfolioContent.projects.map((project) =>
      project.id === 'atlasia' ? { ...project, enabled: false } : project,
    )
    const { container } = render(<SelectedWorkSection projects={projects} />)

    expect(
      screen.queryByRole('heading', { level: 3, name: 'Atlasia' }),
    ).not.toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(2)
    expect(
      container.querySelector('[data-selected-project="atlasia"]'),
    ).not.toBeInTheDocument()
    expect(screen.getByText('Trabalho selecionado / 02')).toBeInTheDocument()
  })

  it('uses a logical heading hierarchy for static reading order', () => {
    render(<SelectedWorkSection />)

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Projetos com decisões verificáveis.',
      }),
    ).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(3)
    expect(
      screen
        .getAllByRole('heading', { level: 4 })
        .map(({ textContent }) => textContent?.trim()),
    ).toContain('Resultado verificado')
  })
})
