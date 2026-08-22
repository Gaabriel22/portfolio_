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
      removeIntentListeners()
      const { enhancePageReveals } = await import('./page-reveal-enhancer')
      if (!cancelled) dispose = enhancePageReveals()
    }

    const start = () => void load()
    const removeIntentListeners = () => {
      window.removeEventListener('scroll', start)
      window.removeEventListener('pointerdown', start)
      document.removeEventListener('keydown', start)
      document.removeEventListener('focusin', start)
    }

    window.addEventListener('scroll', start, { passive: true, once: true })
    window.addEventListener('pointerdown', start, {
      passive: true,
      once: true,
    })
    document.addEventListener('keydown', start, { once: true })
    document.addEventListener('focusin', start, { once: true })

    return () => {
      cancelled = true
      removeIntentListeners()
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
