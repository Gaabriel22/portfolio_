import { animate } from 'motion/mini'

type GraphNode = HTMLButtonElement & {
  dataset: DOMStringMap & {
    graphNode?: string
  }
}

type GraphRoute = SVGPathElement & {
  dataset: DOMStringMap & {
    graphRoute?: string
    sourceId?: string
    targetId?: string
  }
}

const select = <ElementType extends Element>(selector: string) =>
  document.querySelector<ElementType>(selector)

export function enhanceTechnologyGraph() {
  const graph = select<HTMLElement>('#technology-graph-canvas')
  const fallback = select<HTMLElement>('#technology-graph-fallback')
  const title = select<HTMLElement>('[data-graph-explanation-title]')
  const description = select<HTMLElement>(
    '[data-graph-explanation-description]',
  )
  const relationshipList = select<HTMLUListElement>(
    '[data-graph-explanation-relationships]',
  )
  const empty = select<HTMLElement>('[data-graph-explanation-empty]')
  const clear = select<HTMLButtonElement>('[data-graph-clear]')
  const announcement = select<HTMLElement>('[data-graph-announcement]')

  if (
    !graph ||
    !title ||
    !description ||
    !relationshipList ||
    !empty ||
    !clear ||
    !announcement
  )
    return () => undefined

  const nodes = [...graph.querySelectorAll<GraphNode>('[data-graph-node]')]
  const routes = [...graph.querySelectorAll<GraphRoute>('[data-graph-route]')]
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
  let selectedId: string | null = null
  let previewId: string | null = null
  let controls: Array<{ stop: () => void }> = []

  graph.dataset.graphReady = 'true'
  fallback?.setAttribute('aria-hidden', 'true')

  const relatedRoutes = (nodeId: string) =>
    routes.filter(
      ({ dataset }) =>
        dataset.sourceId === nodeId || dataset.targetId === nodeId,
    )

  const render = () => {
    controls.forEach((control) => control.stop())
    controls = []
    const activeId = previewId ?? selectedId
    const activeNode = nodes.find(
      ({ dataset }) => dataset.graphNode === activeId,
    )
    const activeRoutes = activeId ? relatedRoutes(activeId) : []
    const routeIds = new Set(
      activeRoutes.map(({ dataset }) => dataset.graphRoute),
    )
    const relatedIds = new Set(
      activeRoutes.flatMap(({ dataset }) => [
        dataset.sourceId,
        dataset.targetId,
      ]),
    )

    for (const node of nodes) {
      const nodeId = node.dataset.graphNode ?? ''
      const previousState = node.dataset.state
      const state = !activeNode
        ? 'idle'
        : nodeId === activeId
          ? 'selected'
          : relatedIds.has(nodeId)
            ? 'related'
            : 'dimmed'
      node.dataset.state = state
      node.setAttribute('aria-pressed', String(selectedId === nodeId))

      if (
        !preference.matches &&
        (state === 'selected' || previousState === 'selected')
      ) {
        controls.push(
          animate(
            node,
            { scale: state === 'selected' ? 1.025 : 1 },
            { duration: 0.18, ease: [0.16, 1, 0.3, 1] },
          ),
        )
      } else {
        node.style.transform = ''
      }
    }

    for (const route of routes) {
      const state = !activeNode
        ? 'idle'
        : routeIds.has(route.dataset.graphRoute)
          ? 'related'
          : 'dimmed'
      route.dataset.state = state

      if (state === 'related' && !preference.matches) {
        controls.push(
          animate(
            route,
            { strokeDashoffset: [24, 0] },
            { duration: 0.9, ease: 'linear', repeat: Infinity },
          ),
        )
      } else {
        route.style.strokeDashoffset = '0'
      }
    }

    const activeLabel = activeNode?.getAttribute('aria-label')
    const activeDescription = activeId
      ? document.getElementById(`graph-node-description-${activeId}`)
          ?.textContent
      : undefined
    title.textContent = activeLabel ?? 'Explore o sistema técnico'
    description.textContent = activeDescription?.trim()
      ? activeDescription.trim()
      : 'Passe o cursor ou use Tab para pré-visualizar. Ative um nó para manter suas relações selecionadas.'
    clear.hidden = !selectedId
    relationshipList.replaceChildren()
    relationshipList.classList.toggle('hidden', activeRoutes.length === 0)
    relationshipList.classList.toggle('grid', activeRoutes.length > 0)
    empty.hidden = activeRoutes.length > 0

    for (const route of activeRoutes) {
      const relationship = document.getElementById(
        `graph-relationship-${route.dataset.graphRoute}`,
      )
      const item = document.createElement('li')
      item.className = 'border-border-subtle border-b pb-3'
      const pair = document.createElement('strong')
      pair.className = 'block font-medium'
      pair.textContent =
        relationship
          ?.querySelector<HTMLElement>('[data-relationship-pair]')
          ?.textContent?.replace(' + ', ' → ') ?? ''
      const label = document.createElement('span')
      label.className = 'text-muted mt-1 block leading-6'
      label.textContent =
        relationship?.querySelector<HTMLElement>('[data-relationship-label]')
          ?.textContent ?? ''
      item.append(pair, label)
      relationshipList.append(item)
    }
  }

  const nodeFromEvent = (event: Event) =>
    (event.target as Element | null)?.closest<GraphNode>('[data-graph-node]')

  const commit = (nodeId: string | null) => {
    selectedId = nodeId
    const node = nodes.find(({ dataset }) => dataset.graphNode === nodeId)
    announcement.textContent = node
      ? `${node.getAttribute('aria-label')} selecionado.`
      : 'Seleção do grafo removida.'
    render()
  }
  const onPointerOver = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return
    const node = nodeFromEvent(event)
    if (!node || node.contains(event.relatedTarget as Node | null)) return
    const nextId = node.dataset.graphNode ?? null
    if (previewId === nextId) return
    previewId = nextId
    render()
  }
  const onPointerOut = (event: PointerEvent) => {
    const node = nodeFromEvent(event)
    if (!node || node.contains(event.relatedTarget as Node | null)) return
    previewId = null
    render()
  }
  const onFocusIn = (event: FocusEvent) => {
    previewId = nodeFromEvent(event)?.dataset.graphNode ?? null
    render()
  }
  const onFocusOut = (event: FocusEvent) => {
    const node = nodeFromEvent(event)
    if (!node || node.contains(event.relatedTarget as Node | null)) return
    previewId = null
    render()
  }
  const onClick = (event: MouseEvent) => {
    const nodeId = nodeFromEvent(event)?.dataset.graphNode
    if (nodeId) commit(selectedId === nodeId ? null : nodeId)
  }
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || !selectedId) return
    event.preventDefault()
    commit(null)
  }
  const onClear = () => commit(null)

  graph.addEventListener('pointerover', onPointerOver)
  graph.addEventListener('pointerout', onPointerOut)
  graph.addEventListener('focusin', onFocusIn)
  graph.addEventListener('focusout', onFocusOut)
  graph.addEventListener('click', onClick)
  graph.addEventListener('keydown', onKeyDown)
  clear.addEventListener('click', onClear)
  preference.addEventListener('change', render)
  render()

  return () => {
    controls.forEach((control) => control.stop())
    delete graph.dataset.graphReady
    fallback?.removeAttribute('aria-hidden')
    graph.removeEventListener('pointerover', onPointerOver)
    graph.removeEventListener('pointerout', onPointerOut)
    graph.removeEventListener('focusin', onFocusIn)
    graph.removeEventListener('focusout', onFocusOut)
    graph.removeEventListener('click', onClick)
    graph.removeEventListener('keydown', onKeyDown)
    clear.removeEventListener('click', onClear)
    preference.removeEventListener('change', render)
  }
}
