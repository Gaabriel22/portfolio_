import { fireEvent, screen, waitFor } from '@testing-library/dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { enhanceTechnologyGraph } from '@/components/graph/interactive-technology-graph'
import { portfolioContent } from '@/content'
import { createTechnologyInteractionModel } from '@/lib/graph/technology-interaction'
import { buildTechnologyGraph } from '@/lib/graph/technology-graph'

const { animate, stop } = vi.hoisted(() => {
  const stop = vi.fn()
  return { animate: vi.fn(() => ({ stop })), stop }
})

vi.mock('motion/mini', () => ({ animate }))

const graph = buildTechnologyGraph(
  portfolioContent.technologyCategories,
  portfolioContent.technologies,
  portfolioContent.technologyRelationships,
)
const model = createTechnologyInteractionModel(graph)

function renderInteraction() {
  document.body.innerHTML = `
    <div id="technology-graph-canvas">
      ${model.nodes
        .map(
          (node) =>
            `<button data-graph-node="${node.id}" aria-label="${node.label}" aria-describedby="graph-node-description-${node.id}" aria-pressed="false">${node.label}</button>`,
        )
        .join('')}
      <svg>
        ${model.relationships
          .map(
            (relationship) =>
              `<path data-graph-route="${relationship.id}" data-source-id="${relationship.sourceId}" data-target-id="${relationship.targetId}" />`,
          )
          .join('')}
      </svg>
    </div>
    <div id="technology-graph-fallback">
      ${model.nodes
        .map(
          (node) =>
            `<span id="graph-node-description-${node.id}">${node.description}</span>`,
        )
        .join('')}
      ${model.relationships
        .map(
          (relationship) =>
            `<div id="graph-relationship-${relationship.id}"><strong data-relationship-pair>${relationship.sourceLabel} + ${relationship.targetLabel}</strong><span data-relationship-label>${relationship.label}</span></div>`,
        )
        .join('')}
    </div>
    <div data-graph-explanation>
      <h3 data-graph-explanation-title>Explore o sistema técnico</h3>
      <p data-graph-explanation-description></p>
      <button data-graph-clear hidden>Limpar seleção</button>
      <ul data-graph-explanation-relationships></ul>
      <p data-graph-explanation-empty></p>
      <span data-graph-announcement></span>
    </div>
  `
  return enhanceTechnologyGraph()
}

describe('interactive technology graph', () => {
  beforeEach(() => {
    animate.mockClear()
    stop.mockClear()
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: (query: string): MediaQueryList => ({
        matches: false,
        media: query,
        onchange: null,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        addListener: () => undefined,
        removeListener: () => undefined,
        dispatchEvent: () => true,
      }),
    })
  })

  it('provides equivalent focus, persistent selection, replacement, and dismissal', async () => {
    const dispose = renderInteraction()
    const nest = screen.getByRole('button', { name: 'NestJS' })
    const prisma = screen.getByRole('button', { name: 'Prisma' })

    fireEvent.focusIn(nest)
    expect(screen.getByRole('heading', { name: 'NestJS' })).toBeInTheDocument()
    expect(
      screen.getAllByText('APIs documentadas por contratos verificáveis'),
    ).toHaveLength(2)

    fireEvent.click(nest)
    fireEvent.focusOut(nest)
    await waitFor(() => expect(nest).toHaveAttribute('aria-pressed', 'true'))
    expect(nest).toHaveAttribute('data-state', 'selected')
    expect(prisma).toHaveAttribute('data-state', 'related')

    fireEvent.click(prisma)
    fireEvent.focusOut(prisma)
    expect(prisma).toHaveAttribute('aria-pressed', 'true')
    expect(nest).toHaveAttribute('aria-pressed', 'false')

    fireEvent.keyDown(prisma, { key: 'Escape' })
    expect(prisma).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByText('Explore o sistema técnico')).toBeInTheDocument()
    dispose()
  })

  it('keeps static emphasis but skips scale and signal animation for reduced motion', () => {
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      value: (query: string): MediaQueryList => ({
        matches: query.includes('prefers-reduced-motion'),
        media: query,
        onchange: null,
        addEventListener: () => undefined,
        removeEventListener: () => undefined,
        addListener: () => undefined,
        removeListener: () => undefined,
        dispatchEvent: () => true,
      }),
    })

    const dispose = renderInteraction()
    const nest = screen.getByRole('button', { name: 'NestJS' })
    fireEvent.click(nest)
    fireEvent.focusOut(nest)

    expect(nest).toHaveAttribute('data-state', 'selected')
    expect(animate).not.toHaveBeenCalled()
    dispose()
  })
})
