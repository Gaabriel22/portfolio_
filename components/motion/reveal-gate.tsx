'use client'

import { lazy, Suspense, useEffect, useState } from 'react'

const HorizontalStoryEnhancer = lazy(() =>
  import('./horizontal-story-enhancer').then((module) => ({
    default: module.HorizontalStoryEnhancer,
  })),
)

const horizontalStoryQuery =
  '(min-width: 64rem) and (min-height: 42rem) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'

export function RevealGate() {
  const [enhanceHorizontalStory, setEnhanceHorizontalStory] = useState(false)

  useEffect(() => {
    let cancelled = false
    let dispose: (() => void) | undefined

    const load = async () => {
      const { enhancePageReveals } = await import('./page-reveal-enhancer')
      if (!cancelled) dispose = enhancePageReveals()
    }

    const schedule = window.requestIdleCallback
      ? () => {
          const id = window.requestIdleCallback(() => void load(), {
            timeout: 900,
          })
          return () => window.cancelIdleCallback(id)
        }
      : () => {
          const id = window.setTimeout(() => void load(), 1)
          return () => window.clearTimeout(id)
        }
    const cancelSchedule = schedule()

    return () => {
      cancelled = true
      cancelSchedule()
      dispose?.()
    }
  }, [])

  useEffect(() => {
    const preference = window.matchMedia(horizontalStoryQuery)
    let observer: IntersectionObserver | undefined

    const evaluate = () => {
      observer?.disconnect()
      setEnhanceHorizontalStory(false)
      if (!preference.matches) return

      const story = document.querySelector('[data-horizontal-story]')
      if (!story || !('IntersectionObserver' in window)) return

      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) return
          observer?.disconnect()
          setEnhanceHorizontalStory(true)
        },
        { rootMargin: '1200px 0px' },
      )
      observer.observe(story)
    }

    preference.addEventListener('change', evaluate)
    evaluate()

    return () => {
      observer?.disconnect()
      preference.removeEventListener('change', evaluate)
    }
  }, [])

  return enhanceHorizontalStory ? (
    <Suspense fallback={null}>
      <HorizontalStoryEnhancer />
    </Suspense>
  ) : null
}
