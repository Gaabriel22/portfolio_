'use client'

import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

const storySelector = '[data-horizontal-story]'

export function HorizontalStoryEnhancer() {
  useGSAP(() => {
    const story = document.querySelector<HTMLElement>(storySelector)
    const stage = story?.querySelector<HTMLElement>('[data-horizontal-stage]')
    const track = story?.querySelector<HTMLElement>('[data-horizontal-track]')
    const panels = story
      ? [...story.querySelectorAll<HTMLElement>('[data-horizontal-panel]')]
      : []

    if (!story || !stage || !track || panels.length < 2) return

    story.dataset.horizontalState = 'ready'

    const distance = () => Math.max(0, track.scrollWidth - stage.clientWidth)
    const movement = gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: stage,
        pin: true,
        start: 'top top',
        end: () => `+=${distance()}`,
        scrub: true,
        invalidateOnRefresh: true,
        anticipatePin: 1,
      },
    })
    const trigger = movement.scrollTrigger

    let focusFrame = 0
    const revealPanel = (index: number) => {
      if (!trigger || index < 0 || index >= panels.length) return
      const progress = index / (panels.length - 1)
      const target = trigger.start + (trigger.end - trigger.start) * progress
      window.scrollTo({ top: target, behavior: 'instant' })
      trigger.update()
      movement.progress(progress)
    }

    const revealFocusedPanel = (event: FocusEvent) => {
      const panel = (event.target as Element | null)?.closest<HTMLElement>(
        '[data-horizontal-panel]',
      )
      if (!panel) return

      const index = panels.indexOf(panel)
      revealPanel(index)
      window.cancelAnimationFrame(focusFrame)
      focusFrame = window.requestAnimationFrame(() => revealPanel(index))
    }

    const prepareKeyboardPanel = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return
      const panel = (event.target as Element | null)?.closest<HTMLElement>(
        '[data-horizontal-panel]',
      )
      if (!panel) return

      const index = panels.indexOf(panel) + (event.shiftKey ? -1 : 1)
      revealPanel(index)
    }

    let refreshFrame = 0
    const refresh = () => {
      window.cancelAnimationFrame(refreshFrame)
      refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh())
    }
    const resizeObserver = new ResizeObserver(refresh)
    resizeObserver.observe(stage)
    resizeObserver.observe(track)
    story.addEventListener('focusin', revealFocusedPanel)
    story.addEventListener('keydown', prepareKeyboardPanel)
    ScrollTrigger.refresh()

    return () => {
      window.cancelAnimationFrame(focusFrame)
      window.cancelAnimationFrame(refreshFrame)
      resizeObserver.disconnect()
      story.removeEventListener('focusin', revealFocusedPanel)
      story.removeEventListener('keydown', prepareKeyboardPanel)
      movement.scrollTrigger?.kill()
      movement.kill()
      gsap.set(track, { clearProps: 'transform,willChange' })
      delete story.dataset.horizontalState
    }
  }, [])

  return null
}
