import { renderToStaticMarkup } from 'react-dom/server'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import Home from '@/app/page'
import { enhancePageReveals } from '@/components/motion/page-reveal-enhancer'

const { animate, animations, stop } = vi.hoisted(() => {
  const animations: Array<{
    resolve: () => void
    reject: () => void
  }> = []
  const stop = vi.fn()
  const animate = vi.fn(() => {
    let resolve: () => void = () => {}
    let reject: () => void = () => {}
    const promise = new Promise<void>((onResolve, onReject) => {
      resolve = onResolve
      reject = onReject
    })
    animations.push({ resolve, reject })
    return { stop, then: promise.then.bind(promise) }
  })

  return { animate, animations, stop }
})

vi.mock('motion/mini', () => ({ animate }))

type ObserverCallback = ConstructorParameters<typeof IntersectionObserver>[0]

let revealObserverCallback: ObserverCallback
const observe = vi.fn()
const unobserve = vi.fn()
const disconnect = vi.fn()

class TestIntersectionObserver {
  constructor(callback: ObserverCallback, options?: IntersectionObserverInit) {
    if (options?.rootMargin === '0px 0px -8% 0px') {
      revealObserverCallback = callback
    }
  }

  observe = observe
  unobserve = unobserve
  disconnect = disconnect
}

const setMotionPreference = (matches: boolean) => {
  Object.defineProperty(window, 'matchMedia', {
    configurable: true,
    value: (): MediaQueryList => ({
      matches,
      media: '(prefers-reduced-motion: reduce)',
      onchange: null,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      addListener: () => undefined,
      removeListener: () => undefined,
      dispatchEvent: () => true,
    }),
  })
}

const renderQueuedReveal = () => {
  document.body.innerHTML = `
    <section data-reveal="heading">
      <button type="button">Continuar</button>
    </section>
  `
  const node = document.querySelector<HTMLElement>('[data-reveal]')!
  vi.spyOn(node, 'getBoundingClientRect').mockReturnValue({
    bottom: 1320,
    height: 120,
    left: 0,
    right: 600,
    top: 1200,
    width: 600,
    x: 0,
    y: 1200,
    toJSON: () => undefined,
  })
  return node
}

describe('page reveal enhancer', () => {
  beforeEach(() => {
    animate.mockClear()
    animations.splice(0)
    stop.mockClear()
    observe.mockClear()
    unobserve.mockClear()
    disconnect.mockClear()
    setMotionPreference(false)
    Object.defineProperty(window, 'IntersectionObserver', {
      configurable: true,
      value: TestIntersectionObserver,
    })
  })

  it('keeps complete static HTML visible before enhancement', () => {
    const html = renderToStaticMarkup(<Home />)
    document.body.innerHTML = html
    const nodes = [...document.querySelectorAll<HTMLElement>('[data-reveal]')]

    expect(nodes).toHaveLength(10)
    expect(nodes.every((node) => node.style.opacity === '')).toBe(true)
    expect(nodes.every((node) => node.style.transform === '')).toBe(true)
    expect(html).toContain('Projetos com decisões verificáveis.')
  })

  it('reveals once and clears temporary presentation styles on completion', async () => {
    const node = renderQueuedReveal()
    const dispose = enhancePageReveals()

    expect(node).toHaveAttribute('data-reveal-state', 'queued')
    expect(node.style.transform).toBe('translateY(1rem)')

    revealObserverCallback(
      [
        {
          isIntersecting: true,
          target: node,
        } as unknown as IntersectionObserverEntry,
      ],
      {} as IntersectionObserver,
    )
    expect(node).toHaveAttribute('data-reveal-state', 'entering')
    expect(animate).toHaveBeenCalledTimes(1)

    animations[0].resolve()
    await Promise.resolve()
    expect(node).toHaveAttribute('data-reveal-state', 'settled')
    expect(node.style.transform).toBe('')

    revealObserverCallback(
      [
        {
          isIntersecting: true,
          target: node,
        } as unknown as IntersectionObserverEntry,
      ],
      {} as IntersectionObserver,
    )
    expect(animate).toHaveBeenCalledTimes(1)
    dispose()
  })

  it('fully disables reveals when reduced motion is requested', () => {
    setMotionPreference(true)
    const node = renderQueuedReveal()
    const dispose = enhancePageReveals()

    expect(node).toHaveAttribute('data-reveal-state', 'settled')
    expect(node.style.opacity).toBe('')
    expect(animate).not.toHaveBeenCalled()
    dispose()
  })

  it('settles focused content without moving focus and cleans up', () => {
    const node = renderQueuedReveal()
    const button = node.querySelector('button')!
    const dispose = enhancePageReveals()

    button.focus()
    expect(button).toHaveFocus()
    expect(node).toHaveAttribute('data-reveal-state', 'settled')

    dispose()
    expect(node).not.toHaveAttribute('data-reveal-state')
    expect(disconnect).toHaveBeenCalled()
  })
})
