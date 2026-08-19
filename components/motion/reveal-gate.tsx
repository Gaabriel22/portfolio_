'use client'

import { useEffect } from 'react'

export function RevealGate() {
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

  return null
}
