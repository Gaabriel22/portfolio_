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

    story.style.contentVisibility = 'visible'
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
    let keyboardNavigation = false
    let keyboardLayout = false
    const revealPanel = (index: number) => {
      if (!trigger || index < 0 || index >= panels.length) return
      const progress = index / (panels.length - 1)
      const target = trigger.start + (trigger.end - trigger.start) * progress
      trigger.scroll(target)
      trigger.update()
      movement.progress(progress)
      gsap.set(track, { x: -distance() * progress })
    }

    const revealFocusedPanel = (event: FocusEvent) => {
      const panel = (event.target as Element | null)?.closest<HTMLElement>(
        '[data-horizontal-panel]',
      )
      if (!panel) return

      if (keyboardNavigation) {
        enableKeyboardLayout()
        return
      }

      const index = panels.indexOf(panel)
      revealPanel(index)
      window.cancelAnimationFrame(focusFrame)
      focusFrame = window.requestAnimationFrame(() => revealPanel(index))
    }

    const detectKeyboardNavigation = (event: KeyboardEvent) => {
      if (event.key !== 'Tab') return
      keyboardNavigation = true
      if (!(event.target as Element | null)?.closest(storySelector)) return

      const focusable = [
        ...document.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ].filter((element) => element.getClientRects().length > 0)
      const currentIndex = focusable.indexOf(event.target as HTMLElement)
      const target = focusable[currentIndex + (event.shiftKey ? -1 : 1)]
      if (!target) return

      event.preventDefault()
      enableKeyboardLayout()
      target.focus({ preventScroll: true })
      target.scrollIntoView({ block: 'center', inline: 'nearest' })
    }

    let refreshFrame = 0
    const refresh = () => {
      window.cancelAnimationFrame(refreshFrame)
      refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh())
    }
    const resizeObserver = new ResizeObserver(refresh)
    const enableKeyboardLayout = () => {
      if (keyboardLayout) return
      keyboardLayout = true
      window.cancelAnimationFrame(focusFrame)
      window.cancelAnimationFrame(refreshFrame)
      resizeObserver.disconnect()
      movement.scrollTrigger?.kill()
      movement.kill()
      gsap.set(track, { clearProps: 'transform,willChange' })
      story.style.removeProperty('content-visibility')
      delete story.dataset.horizontalState
    }

    resizeObserver.observe(stage)
    resizeObserver.observe(track)
    document.addEventListener('keydown', detectKeyboardNavigation, true)
    story.addEventListener('focusin', revealFocusedPanel)
    ScrollTrigger.refresh()

    return () => {
      window.cancelAnimationFrame(focusFrame)
      window.cancelAnimationFrame(refreshFrame)
      resizeObserver.disconnect()
      document.removeEventListener('keydown', detectKeyboardNavigation, true)
      story.removeEventListener('focusin', revealFocusedPanel)
      movement.scrollTrigger?.kill()
      movement.kill()
      gsap.set(track, { clearProps: 'transform,willChange' })
      delete story.dataset.horizontalState
    }
  }, [])

  return null
}
