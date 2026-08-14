import { describe, expect, it } from 'vitest'

import { portfolioContent } from '@/content'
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
})
