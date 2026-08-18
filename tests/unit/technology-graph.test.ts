import { describe, expect, it } from 'vitest'

import { portfolioContent } from '@/content'
import {
  createTechnologyInteractionModel,
  describeTechnologyNode,
  getTechnologySelection,
} from '@/lib/graph/technology-interaction'
import { buildTechnologyGraph } from '@/lib/graph/technology-graph'

describe('technology graph model', () => {
  it('groups every declared technology and relationship deterministically', () => {
    const graph = buildTechnologyGraph(
      portfolioContent.technologyCategories,
      portfolioContent.technologies,
      portfolioContent.technologyRelationships,
    )

    expect(graph.categories).toHaveLength(5)
    expect(graph.nodes).toHaveLength(25)
    expect(graph.categories.flatMap((category) => category.nodes)).toHaveLength(
      25,
    )
    expect(graph.relationships).toHaveLength(14)
    expect(
      graph.relationships.every((relationship) =>
        relationship.path.startsWith('M '),
      ),
    ).toBe(true)
  })

  it('fails when typed content has no approved visual position', () => {
    expect(() =>
      buildTechnologyGraph(
        portfolioContent.technologyCategories,
        [
          ...portfolioContent.technologies,
          {
            id: 'unpositioned',
            label: 'Unpositioned',
            categoryId: 'full-stack',
            icon: 'typescript',
            description: 'Test-only graph node.',
          },
        ],
        portfolioContent.technologyRelationships,
      ),
    ).toThrow('Missing graph position for unpositioned')
  })

  it('maps a selection to only its declared nodes and routes', () => {
    const graph = buildTechnologyGraph(
      portfolioContent.technologyCategories,
      portfolioContent.technologies,
      portfolioContent.technologyRelationships,
    )
    const model = createTechnologyInteractionModel(graph)
    const selection = getTechnologySelection(model, 'nestjs')

    expect(selection?.routeIds).toEqual(
      new Set(['nodejs-nestjs', 'nestjs-openapi', 'nestjs-prisma']),
    )
    expect(selection?.relatedNodeIds).toEqual(
      new Set(['nestjs', 'nodejs', 'openapi', 'prisma']),
    )
    expect(describeTechnologyNode(model, 'nestjs')).toContain(
      'APIs documentadas por contratos verificáveis',
    )
    expect(getTechnologySelection(model, 'unknown')).toBeNull()
  })
})
