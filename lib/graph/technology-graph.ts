import type {
  TechnologyCategory,
  TechnologyNode,
  TechnologyRelationship,
} from '@/content/types'

export const graphCanvas = {
  width: 1020,
  height: 720,
  nodeWidth: 200,
  nodeHeight: 64,
} as const

type Position = { x: number; y: number }

const positions: Record<string, Position> = {
  typescript: { x: 20, y: 100 },
  react: { x: 20, y: 180 },
  nextjs: { x: 20, y: 260 },
  nodejs: { x: 20, y: 340 },
  nestjs: { x: 20, y: 420 },
  tailwindcss: { x: 20, y: 500 },
  postgresql: { x: 20, y: 580 },
  prisma: { x: 280, y: 100 },
  mysql: { x: 280, y: 180 },
  mongodb: { x: 280, y: 260 },
  supabase: { x: 280, y: 340 },
  openapi: { x: 280, y: 420 },
  git: { x: 540, y: 100 },
  docker: { x: 540, y: 180 },
  vite: { x: 540, y: 260 },
  vitest: { x: 540, y: 340 },
  electron: { x: 540, y: 420 },
  vuejs: { x: 800, y: 100 },
  nuxt: { x: 800, y: 180 },
  angular: { x: 800, y: 260 },
  python: { x: 800, y: 340 },
  go: { x: 800, y: 420 },
  html: { x: 280, y: 580 },
  css: { x: 540, y: 580 },
  javascript: { x: 800, y: 580 },
}

export type PositionedTechnology = TechnologyNode & Position

export type TechnologyGraphModel = {
  categories: readonly (TechnologyCategory & {
    nodes: readonly PositionedTechnology[]
  })[]
  nodes: readonly PositionedTechnology[]
  relationships: readonly (TechnologyRelationship & {
    path: string
    source: PositionedTechnology
    target: PositionedTechnology
  })[]
}

function connectionPath(source: Position, target: Position) {
  const sourceCenter = {
    x: source.x + graphCanvas.nodeWidth / 2,
    y: source.y + graphCanvas.nodeHeight / 2,
  }
  const targetCenter = {
    x: target.x + graphCanvas.nodeWidth / 2,
    y: target.y + graphCanvas.nodeHeight / 2,
  }
  const middleX = (sourceCenter.x + targetCenter.x) / 2

  return `M ${sourceCenter.x} ${sourceCenter.y} C ${middleX} ${sourceCenter.y}, ${middleX} ${targetCenter.y}, ${targetCenter.x} ${targetCenter.y}`
}

export function buildTechnologyGraph(
  categories: readonly TechnologyCategory[],
  technologies: readonly TechnologyNode[],
  relationships: readonly TechnologyRelationship[],
): TechnologyGraphModel {
  const nodes = technologies.map((technology) => {
    const position = positions[technology.id]
    if (!position)
      throw new Error(`Missing graph position for ${technology.id}`)
    return { ...technology, ...position }
  })
  const nodeById = new Map(nodes.map((node) => [node.id, node]))

  return {
    categories: [...categories]
      .sort((a, b) => a.order - b.order)
      .map((category) => ({
        ...category,
        nodes: nodes.filter((node) => node.categoryId === category.id),
      })),
    nodes,
    relationships: relationships.map((relationship) => {
      const source = nodeById.get(relationship.sourceId)
      const target = nodeById.get(relationship.targetId)
      if (!source || !target)
        throw new Error(`Invalid graph relationship ${relationship.id}`)

      return {
        ...relationship,
        source,
        target,
        path: connectionPath(source, target),
      }
    }),
  }
}
