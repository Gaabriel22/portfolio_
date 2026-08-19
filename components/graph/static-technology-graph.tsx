import { portfolioContent } from '@/content'
import {
  createTechnologyInteractionModel,
  describeTechnologyNode,
} from '@/lib/graph/technology-interaction'
import { buildTechnologyGraph, graphCanvas } from '@/lib/graph/technology-graph'

import { GraphInteractionGate } from './graph-interaction-gate'
import { GraphExplanation } from './graph-explanation'
import { TechnologyIcon } from './technology-icon'

const categoryLabels: Record<string, { left: string; top: string }> = {
  'full-stack': { left: '2%', top: '3%' },
  'data-contracts': { left: '27.5%', top: '3%' },
  'engineering-delivery': { left: '53%', top: '3%' },
  complementary: { left: '78.5%', top: '3%' },
  'web-foundations': { left: '27.5%', top: '75%' },
}

export function StaticTechnologyGraph() {
  const graph = buildTechnologyGraph(
    portfolioContent.technologyCategories,
    portfolioContent.technologies,
    portfolioContent.technologyRelationships,
  )
  const interactionModel = createTechnologyInteractionModel(graph)

  return (
    <section
      className="mx-auto w-full max-w-(--content-max) px-(--space-page) py-(--space-section)"
      id="stack"
      aria-labelledby="stack-title"
    >
      <div
        className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-[clamp(2rem,8vw,9rem)] max-lg:grid-cols-1"
        data-reveal="heading"
      >
        <h2
          className="m-0 max-w-[11ch] text-[clamp(2.75rem,6vw,5.75rem)] leading-[0.94] font-medium tracking-[-0.06em]"
          id="stack-title"
        >
          Stack como sistema, não inventário.
        </h2>
        <p className="text-muted m-0 max-w-(--measure) self-end text-[clamp(1.0625rem,1.5vw,1.25rem)] leading-[1.7]">
          As tecnologias aparecem pelas relações que sustentam interface,
          serviços, dados, qualidade e entrega. Cada rota abaixo existe no
          modelo, sem conexões decorativas.
        </p>
      </div>

      <div data-interactive-technology-graph>
        <div
          className="border-border bg-surface relative mt-[clamp(4rem,9vw,8rem)] hidden aspect-17/12 min-h-192 overflow-hidden border lg:block"
          data-technology-graph
          id="technology-graph-canvas"
        >
          <div
            className="absolute inset-0 bg-[linear-gradient(90deg,rgb(112_160_255/0.04)_1px,transparent_1px)] bg-size-[25.5%_100%]"
            aria-hidden="true"
          />

          {graph.categories.map((category) => (
            <p
              className="text-muted absolute m-0 max-w-[18%] font-mono text-[0.6875rem] leading-4 tracking-[0.06em] uppercase"
              style={categoryLabels[category.id]}
              key={category.id}
              aria-hidden="true"
            >
              {category.label}
            </p>
          ))}

          <svg
            className="absolute inset-0 h-full w-full"
            viewBox={`0 0 ${graphCanvas.width} ${graphCanvas.height}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <marker
                id="graph-arrow"
                markerWidth="7"
                markerHeight="7"
                refX="6"
                refY="3.5"
                orient="auto"
              >
                <path d="M 0 0 L 7 3.5 L 0 7 z" fill="context-stroke" />
              </marker>
            </defs>
            {graph.relationships.map((relationship) => (
              <path
                className="data-[state=related]:stroke-accent data-[state=dimmed]:opacity-10"
                d={relationship.path}
                data-graph-route={relationship.id}
                data-label={relationship.label}
                data-source-id={relationship.sourceId}
                data-source-label={relationship.source.label}
                data-state="idle"
                data-target-id={relationship.targetId}
                data-target-label={relationship.target.label}
                fill="none"
                markerEnd="url(#graph-arrow)"
                stroke="var(--portfolio-border)"
                strokeDasharray="5 7"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
                key={relationship.id}
              />
            ))}
          </svg>

          {graph.nodes.map((node) => (
            <button
              className="border-border bg-canvas text-foreground data-[state=selected]:border-accent data-[state=selected]:bg-surface-raised data-[state=related]:border-accent/70 absolute flex cursor-pointer items-center gap-3 border px-3 text-left font-sans transition-[border-color,background-color,opacity] duration-(--duration-fast) data-[state=dimmed]:opacity-35"
              style={{
                left: `${(node.x / graphCanvas.width) * 100}%`,
                top: `${(node.y / graphCanvas.height) * 100}%`,
                width: `${(graphCanvas.nodeWidth / graphCanvas.width) * 100}%`,
                height: `${(graphCanvas.nodeHeight / graphCanvas.height) * 100}%`,
              }}
              aria-describedby={`graph-node-description-${node.id}`}
              aria-label={node.label}
              aria-pressed="false"
              data-description={node.description}
              data-graph-node={node.id}
              data-label={node.label}
              data-state="idle"
              key={node.id}
              type="button"
            >
              <span className="text-accent shrink-0">
                <TechnologyIcon slug={node.icon} />
              </span>
              <span className="truncate text-sm font-medium">{node.label}</span>
              <span
                className="sr-only"
                id={`graph-node-description-${node.id}`}
              >
                {describeTechnologyNode(interactionModel, node.id)}
              </span>
            </button>
          ))}
        </div>

        <div className="hidden lg:block">
          <GraphExplanation />
          <GraphInteractionGate />
        </div>
      </div>

      <div className="mt-12 lg:sr-only" id="technology-graph-fallback">
        <div className="grid gap-12">
          {graph.categories.map((category) => (
            <section key={category.id} aria-labelledby={`${category.id}-title`}>
              <h3
                className="m-0 text-2xl font-medium"
                id={`${category.id}-title`}
              >
                {category.label}
              </h3>
              <p className="text-muted mt-2 mb-0 leading-7">
                {category.description}
              </p>
              <ul className="mt-6 grid list-none gap-4 p-0">
                {category.nodes.map((node) => (
                  <li
                    className="border-border-subtle border-b pb-4"
                    key={node.id}
                  >
                    <strong className="font-medium">{node.label}</strong>
                    <span className="text-muted mt-1 block leading-7">
                      {node.description}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <section className="mt-14" aria-labelledby="relationships-title">
          <h3 className="m-0 text-2xl font-medium" id="relationships-title">
            Relações declaradas
          </h3>
          <ul className="mt-6 grid list-none gap-4 p-0">
            {graph.relationships.map((relationship) => (
              <li
                className="border-border-subtle border-b pb-4"
                key={relationship.id}
              >
                <strong className="font-medium">
                  {relationship.source.label} + {relationship.target.label}
                </strong>
                <span className="text-muted mt-1 block leading-7">
                  {relationship.label}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  )
}
