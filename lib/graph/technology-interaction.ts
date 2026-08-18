import type { TechnologyGraphModel } from './technology-graph'

export type TechnologyInteractionNode = {
  id: string
  label: string
  description: string
}

export type TechnologyInteractionRelationship = {
  id: string
  sourceId: string
  sourceLabel: string
  targetId: string
  targetLabel: string
  label: string
}

export type TechnologyInteractionModel = {
  nodes: readonly TechnologyInteractionNode[]
  relationships: readonly TechnologyInteractionRelationship[]
}

export type TechnologySelection = {
  node: TechnologyInteractionNode
  relationships: readonly TechnologyInteractionRelationship[]
  relatedNodeIds: ReadonlySet<string>
  routeIds: ReadonlySet<string>
}

export function createTechnologyInteractionModel(
  graph: TechnologyGraphModel,
): TechnologyInteractionModel {
  return {
    nodes: graph.nodes.map(({ id, label, description }) => ({
      id,
      label,
      description,
    })),
    relationships: graph.relationships.map(
      ({ id, sourceId, targetId, label, source, target }) => ({
        id,
        sourceId,
        sourceLabel: source.label,
        targetId,
        targetLabel: target.label,
        label,
      }),
    ),
  }
}

export function getTechnologySelection(
  model: TechnologyInteractionModel,
  nodeId: string,
): TechnologySelection | null {
  const node = model.nodes.find((candidate) => candidate.id === nodeId)
  if (!node) return null

  const relationships = model.relationships.filter(
    ({ sourceId, targetId }) => sourceId === nodeId || targetId === nodeId,
  )
  const relatedNodeIds = new Set<string>([nodeId])

  for (const relationship of relationships) {
    relatedNodeIds.add(relationship.sourceId)
    relatedNodeIds.add(relationship.targetId)
  }

  return {
    node,
    relationships,
    relatedNodeIds,
    routeIds: new Set(relationships.map(({ id }) => id)),
  }
}

export function describeTechnologyNode(
  model: TechnologyInteractionModel,
  nodeId: string,
) {
  const selection = getTechnologySelection(model, nodeId)
  if (!selection) return ''

  const relationshipText = selection.relationships
    .map(
      ({ sourceLabel, targetLabel, label }) =>
        `${sourceLabel} e ${targetLabel}: ${label}`,
    )
    .join('; ')

  return relationshipText
    ? `${selection.node.description} Relações: ${relationshipText}.`
    : `${selection.node.description} Nenhuma relação direta declarada.`
}
