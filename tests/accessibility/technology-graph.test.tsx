import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { StaticTechnologyGraph } from '@/components/graph/static-technology-graph'
import { portfolioContent } from '@/content'

describe('static technology graph', () => {
  it('renders every approved icon and visible graph label from typed content', () => {
    const { container } = render(<StaticTechnologyGraph />)
    const visualGraph = container.querySelector('[data-technology-graph]')

    expect(visualGraph).toBeInTheDocument()
    expect(visualGraph?.querySelectorAll('svg')).toHaveLength(26)
    expect(
      visualGraph?.querySelectorAll(
        'use[href^="/technology-icons.svg#technology-icon-"]',
      ),
    ).toHaveLength(25)
    expect(visualGraph?.querySelectorAll('[data-graph-node]')).toHaveLength(25)
    for (const technology of portfolioContent.technologies) {
      expect(screen.getAllByText(technology.label)).toHaveLength(2)
      expect(
        screen.getByRole('button', { name: technology.label }),
      ).toHaveAttribute('aria-pressed', 'false')
    }
  })

  it('provides complete semantic categories and relationship explanations', () => {
    render(<StaticTechnologyGraph />)

    for (const category of portfolioContent.technologyCategories) {
      expect(
        screen.getByRole('heading', { level: 3, name: category.label }),
      ).toBeInTheDocument()
    }
    for (const relationship of portfolioContent.technologyRelationships) {
      expect(screen.getByText(relationship.label)).toBeInTheDocument()
    }
    expect(
      screen.getByRole('heading', { level: 3, name: 'Relações declaradas' }),
    ).toBeInTheDocument()
  })
})
