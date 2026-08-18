'use client'

import { useEffect } from 'react'

export function GraphInteractionGate() {
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')
    const graph = document.getElementById('technology-graph-canvas')
    if (!graph) return

    let observer: IntersectionObserver | undefined
    let dispose: (() => void) | undefined
    let cancelled = false

    const update = () => {
      observer?.disconnect()
      observer = undefined

      if (!desktop.matches) {
        dispose?.()
        dispose = undefined
        return
      }

      observer = new IntersectionObserver(
        async ([entry]) => {
          if (!entry.isIntersecting) return
          observer?.disconnect()
          const { enhanceTechnologyGraph } =
            await import('./interactive-technology-graph')
          if (!cancelled && desktop.matches) dispose = enhanceTechnologyGraph()
        },
        { rootMargin: '800px 0px' },
      )
      observer.observe(graph)
    }

    update()
    desktop.addEventListener('change', update)

    return () => {
      cancelled = true
      observer?.disconnect()
      dispose?.()
      desktop.removeEventListener('change', update)
    }
  }, [])

  return null
}
