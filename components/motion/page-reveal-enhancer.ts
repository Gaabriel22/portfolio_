import { animate } from 'motion/mini'

import {
  revealEase,
  revealSequenceStep,
  revealVocabulary,
  type RevealKind,
} from '@/lib/motion/reveal-vocabulary'

type RevealNode = HTMLElement & {
  dataset: DOMStringMap & {
    reveal?: RevealKind
    revealOrder?: string
    revealState?: 'queued' | 'entering' | 'settled'
  }
}

type AnimationControl = ReturnType<typeof animate>

const revealSelector = '[data-reveal]'

export function enhancePageReveals() {
  const nodes = [...document.querySelectorAll<RevealNode>(revealSelector)]
  if (nodes.length === 0) return () => undefined

  const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
  const controls = new Map<RevealNode, AnimationControl>()
  let observer: IntersectionObserver | undefined
  let visibilityObserver: IntersectionObserver | undefined
  const visibilityRoots = new Set<HTMLElement>()
  let disposed = false

  const settle = (node: RevealNode, stop = true) => {
    if (stop) controls.get(node)?.stop()
    controls.delete(node)
    observer?.unobserve(node)
    node.style.removeProperty('transform')
    node.style.removeProperty('will-change')
    node.dataset.revealState = 'settled'
  }

  const settleAll = () => {
    observer?.disconnect()
    visibilityObserver?.disconnect()
    nodes.forEach((node) => settle(node))
  }

  const onPreferenceChange = () => {
    if (preference.matches) settleAll()
  }

  const onFocusIn = (event: FocusEvent) => {
    const node = (event.target as Element | null)?.closest<RevealNode>(
      revealSelector,
    )
    if (node) settle(node)
  }

  preference.addEventListener('change', onPreferenceChange)
  document.addEventListener('focusin', onFocusIn)

  if (preference.matches || !('IntersectionObserver' in window)) {
    settleAll()
  } else {
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue

          const node = entry.target as RevealNode
          observer?.unobserve(node)
          if (node.dataset.revealState !== 'queued') continue

          const kind = node.dataset.reveal ?? 'content'
          const preset = revealVocabulary[kind]
          const parsedOrder = Number.parseInt(
            node.dataset.revealOrder ?? '0',
            10,
          )
          const order = Number.isFinite(parsedOrder)
            ? Math.min(Math.max(parsedOrder, 0), 3)
            : 0
          node.dataset.revealState = 'entering'
          node.style.willChange = 'transform'

          const control = animate(
            node,
            {
              transform: [preset.transform, 'translateY(0)'],
            },
            {
              delay: order * revealSequenceStep,
              duration: preset.duration,
              ease: revealEase,
            },
          )
          controls.set(node, control)
          void control.then(
            () => {
              if (!disposed) settle(node, false)
            },
            () => {
              if (!disposed) settle(node, false)
            },
          )
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    )

    visibilityObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const root = entry.target as HTMLElement
          root.style.contentVisibility = 'visible'
          visibilityObserver?.unobserve(root)
        }
      },
      { rootMargin: '100% 0px' },
    )

    for (const node of nodes) {
      const root = node.closest<HTMLElement>('section, footer')
      if (
        root &&
        !visibilityRoots.has(root) &&
        getComputedStyle(root).contentVisibility === 'auto'
      ) {
        visibilityRoots.add(root)
        visibilityObserver.observe(root)
      }
    }

    for (const node of nodes) {
      const skippedByContentVisibility =
        typeof node.checkVisibility === 'function' &&
        !node.checkVisibility({ contentVisibilityAuto: true })
      const bounds = node.getBoundingClientRect()
      if (
        !skippedByContentVisibility &&
        bounds.top < window.innerHeight * 0.92
      ) {
        settle(node)
        continue
      }

      const kind = node.dataset.reveal ?? 'content'
      const preset = revealVocabulary[kind]
      node.style.transform = preset.transform
      node.dataset.revealState = 'queued'
      observer.observe(node)
    }
  }

  return () => {
    disposed = true
    observer?.disconnect()
    visibilityObserver?.disconnect()
    controls.forEach((control) => control.stop())
    controls.clear()
    nodes.forEach((node) => {
      node.style.removeProperty('transform')
      node.style.removeProperty('will-change')
      delete node.dataset.revealState
    })
    visibilityRoots.forEach((root) =>
      root.style.removeProperty('content-visibility'),
    )
    preference.removeEventListener('change', onPreferenceChange)
    document.removeEventListener('focusin', onFocusIn)
  }
}
