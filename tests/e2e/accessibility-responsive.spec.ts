import AxeBuilder from '@axe-core/playwright'
import type { Browser, Page } from '@playwright/test'

import { expect, test } from './fixtures'

test.describe.configure({ mode: 'serial' })

const supportedViewports = [
  { name: 'minimum', width: 320, height: 720 },
  { name: 'phone', width: 390, height: 844 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop-minimum', width: 1024, height: 768 },
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'ultrawide', width: 1920, height: 1080 },
  { name: 'maximum', width: 2560, height: 1440 },
] as const

const assertNoPageOverflow = async (page: Page) => {
  const dimensions = await page.evaluate(() => {
    const clientWidth = document.documentElement.clientWidth
    const offenders = [...document.body.querySelectorAll<HTMLElement>('*')]
      .flatMap((element) => {
        const bounds = element.getBoundingClientRect()
        if (
          element.getClientRects().length === 0 ||
          (bounds.left >= -1 && bounds.right <= clientWidth + 1)
        )
          return []

        return [
          {
            element: `${element.tagName.toLowerCase()}${element.id ? `#${element.id}` : ''}${element.dataset.horizontalTrack !== undefined ? '[data-horizontal-track]' : ''}`,
            left: Math.round(bounds.left),
            right: Math.round(bounds.right),
            width: Math.round(bounds.width),
          },
        ]
      })
      .sort((a, b) => b.right - a.right)
      .slice(0, 8)

    return {
      clientWidth,
      scrollWidth: document.documentElement.scrollWidth,
      offenders,
    }
  })

  expect(
    dimensions.scrollWidth,
    JSON.stringify(dimensions.offenders),
  ).toBeLessThanOrEqual(dimensions.clientWidth)
}

const assertCoreSections = async (page: Page) => {
  for (const name of [
    'Gabriel Amaral',
    'Uma stack, do componente ao banco.',
    'SaaS, automações e suporte técnico.',
    'Projetos com decisões verificáveis.',
    'Dados, arquitetura, testes e integração.',
    'Precisa de uma aplicação, integração ou automação?',
  ]) {
    await expect(page.getByRole('heading', { name })).toBeAttached()
  }
}

test('supported viewport matrix preserves content and page reflow', async ({
  page,
  browserHealth,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop')

  for (const viewport of supportedViewports) {
    await page.setViewportSize(viewport)
    await page.goto('/')
    await assertNoPageOverflow(page)
    await assertCoreSections(page)

    const graphCanvas = page.locator('#technology-graph-canvas')
    const graphFallback = page.locator('#technology-graph-fallback')
    if (viewport.width < 1024) {
      await expect(graphCanvas).toBeHidden()
      await expect(graphFallback).toBeVisible()
      await expect(page.locator('[data-horizontal-story]')).not.toHaveAttribute(
        'data-horizontal-state',
      )
    } else {
      await expect(graphCanvas).toBeVisible()
    }
  }

  expect(browserHealth.errors).toEqual([])
})

test('zoom, reflow, text spacing, and font enlargement keep content usable', async ({
  page,
  browserHealth,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop')

  const cases = [
    { name: 'effective-200-percent-zoom', width: 720, height: 900, css: '' },
    { name: 'effective-400-percent-reflow', width: 320, height: 900, css: '' },
    {
      name: 'wcag-text-spacing',
      width: 320,
      height: 900,
      css: `
        * { letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }
        p, li { line-height: 1.5 !important; }
        p { margin-bottom: 2em !important; }
      `,
    },
    {
      name: 'enlarged-browser-font',
      width: 1024,
      height: 900,
      css: 'html { font-size: 125% !important; }',
    },
  ] as const

  for (const testCase of cases) {
    await page.setViewportSize(testCase)
    await page.goto('/')
    if (testCase.css) await page.addStyleTag({ content: testCase.css })

    await assertNoPageOverflow(page)
    await assertCoreSections(page)
    await expect(
      page.getByRole('link', {
        name: /E-mail gabrielvieira2205@gmail\.com/i,
      }),
    ).toBeAttached()
    await expect(page.locator('[data-horizontal-story]')).not.toHaveAttribute(
      'data-horizontal-state',
    )
  }

  expect(browserHealth.errors).toEqual([])
})

test('keyboard traversal remains ordered, visible, and free of traps', async ({
  page,
  browserHealth,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop')

  await page.goto('/')
  await page.keyboard.press('Tab')
  const skipLink = page.getByRole('link', {
    name: 'Ir para o conteúdo principal',
  })
  await expect(skipLink).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()

  const visited: string[] = []
  const finalLink = page.getByRole('link', { name: 'Voltar ao início' })

  for (let step = 0; step < 80; step += 1) {
    await page.keyboard.press('Tab')

    const focused = page.locator(':focus')
    await expect(focused).toBeVisible()
    const readFocusState = () =>
      focused.evaluate((element) => {
        const bounds = element.getBoundingClientRect()
        const header = document.querySelector<HTMLElement>('.site-header')
        const headerBounds = header?.getBoundingClientRect()
        const overlapsHeader = Boolean(
          headerBounds &&
          bounds.top < headerBounds.bottom &&
          bounds.bottom > headerBounds.top &&
          bounds.left < headerBounds.right &&
          bounds.right > headerBounds.left,
        )

        return {
          key: `${[
            ...document.querySelectorAll(
              'a[href], button, [tabindex]:not([tabindex="-1"])',
            ),
          ].indexOf(
            element,
          )}:${element.tagName}:${element.getAttribute('href') ?? element.getAttribute('data-graph-node') ?? element.textContent?.trim()}`,
          insideViewport:
            bounds.top >= 0 &&
            bounds.left >= 0 &&
            bounds.bottom <= window.innerHeight &&
            bounds.right <= window.innerWidth,
          overlapsHeader,
        }
      })

    await expect
      .poll(async () => {
        const state = await readFocusState()
        return {
          insideViewport: state.insideViewport,
          overlapsHeader: state.overlapsHeader,
        }
      })
      .toEqual({ insideViewport: true, overlapsHeader: false })

    const state = await readFocusState()
    expect(visited, `focus cycle at ${state.key}`).not.toContain(state.key)
    visited.push(state.key)

    if (
      await finalLink.evaluate((element) => element === document.activeElement)
    )
      break
  }

  await expect(finalLink).toBeFocused()
  expect(visited.length).toBeGreaterThan(35)
  expect(browserHealth.errors).toEqual([])
})

test('visible interactive targets meet WCAG 2.2 minimum sizing', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop')

  for (const viewport of [
    { width: 320, height: 720 },
    { width: 1440, height: 900 },
  ]) {
    await page.setViewportSize(viewport)
    await page.goto('/')

    const undersized = await page
      .locator('a[href], button')
      .evaluateAll((elements) =>
        elements.flatMap((element) => {
          const style = getComputedStyle(element)
          if (
            style.display === 'none' ||
            style.visibility === 'hidden' ||
            (element as HTMLElement).hidden ||
            element.getClientRects().length === 0
          )
            return []

          const bounds = element.getBoundingClientRect()
          return bounds.width < 24 || bounds.height < 24
            ? [
                {
                  label:
                    element.getAttribute('aria-label') ??
                    element.textContent?.trim() ??
                    element.tagName,
                  width: bounds.width,
                  height: bounds.height,
                },
              ]
            : []
        }),
      )

    expect(undersized).toEqual([])
  }
})

test('landmarks, headings, links, and graph state expose semantic structure', async ({
  page,
  browserHealth,
}, testInfo) => {
  await page.goto('/')

  await expect(page.getByRole('banner')).toHaveCount(1)
  await expect(page.getByRole('main')).toHaveCount(1)
  await expect(page.getByRole('contentinfo')).toHaveCount(1)
  await expect(
    page.getByRole('navigation', { name: 'Navegação principal' }),
  ).toHaveCount(1)
  await expect(
    page.getByRole('navigation', { name: 'Formas de contato' }),
  ).toHaveCount(1)

  const headingLevels = await page
    .getByRole('heading')
    .evaluateAll((headings) =>
      headings.map((heading) => Number(heading.tagName[1])),
    )
  expect(headingLevels[0]).toBe(1)
  expect(headingLevels.filter((level) => level === 1)).toHaveLength(1)
  for (let index = 1; index < headingLevels.length; index += 1) {
    expect(headingLevels[index] - headingLevels[index - 1]).toBeLessThanOrEqual(
      1,
    )
  }

  const emptyLinkNames = await page
    .getByRole('link')
    .evaluateAll(
      (links) =>
        links.filter(
          (link) =>
            !link.getAttribute('aria-label') && !link.textContent?.trim(),
        ).length,
    )
  expect(emptyLinkNames).toBe(0)

  if (testInfo.project.name !== 'chromium-mobile') {
    const nest = page.getByRole('button', { name: 'NestJS', exact: true })
    const announcement = page.locator('[data-graph-announcement]')
    await nest.hover()
    await expect(announcement).toBeEmpty()
    await nest.focus()
    await nest.press('Space')
    await expect(announcement).toHaveText('NestJS selecionado.')
    await nest.press('Escape')
    await expect(announcement).toHaveText('Seleção do grafo removida.')
  } else {
    await expect(page.locator('#technology-graph-fallback')).toBeVisible()
  }

  const accessibility = await new AxeBuilder({ page }).analyze()
  expect(accessibility.violations).toEqual([])
  expect(browserHealth.errors).toEqual([])
})

test('preferences, coarse pointer, orientation, and no-JavaScript retain alternatives', async ({
  page,
  browser,
  baseURL,
  browserHealth,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop')

  await page.emulateMedia({ reducedMotion: 'reduce', forcedColors: 'active' })
  await page.goto('/')
  await expect(page.locator('[data-horizontal-story]')).not.toHaveAttribute(
    'data-horizontal-state',
  )
  await assertNoPageOverflow(page)

  await assertAlternativeContext(browser, baseURL, {
    hasTouch: true,
    isMobile: false,
    viewport: { width: 1440, height: 900 },
  })
  await assertAlternativeContext(browser, baseURL, {
    hasTouch: true,
    isMobile: true,
    viewport: { width: 844, height: 390 },
  })
  await assertAlternativeContext(browser, baseURL, {
    hasTouch: true,
    isMobile: true,
    viewport: { width: 390, height: 844 },
  })
  await assertNoJavaScriptContext(browser, baseURL)

  expect(browserHealth.errors).toEqual([])
})

test('@visual captures responsive and accessibility matrix', async ({
  page,
  browserHealth,
}, testInfo) => {
  test.skip(
    !['chromium-desktop', 'firefox-desktop', 'webkit-desktop'].includes(
      testInfo.project.name,
    ),
  )

  for (const viewport of supportedViewports) {
    await page.setViewportSize(viewport)
    await page.goto('/')
    await page.addStyleTag({
      content: '.site-header { position: absolute !important; }',
    })
    await captureFullPage(
      page,
      `checkpoint-14-${testInfo.project.name}-${viewport.name}`,
    )
  }

  await page.setViewportSize({ width: 320, height: 900 })
  await page.goto('/')
  await page.addStyleTag({
    content: `
      .site-header { position: absolute !important; }
      * { letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }
      p, li { line-height: 1.5 !important; }
      p { margin-bottom: 2em !important; }
    `,
  })
  await captureFullPage(
    page,
    `checkpoint-14-${testInfo.project.name}-text-spacing`,
  )

  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' })
  await page.goto('/')
  await page.getByRole('link', { name: 'Conhecer meu trabalho' }).focus()
  await captureFullPage(
    page,
    `checkpoint-14-${testInfo.project.name}-forced-colors-focus`,
  )

  expect(browserHealth.errors).toEqual([])
})

const assertAlternativeContext = async (
  browser: Browser,
  baseURL: string | undefined,
  options: {
    hasTouch: boolean
    isMobile: boolean
    viewport: { width: number; height: number }
  },
) => {
  const context = await browser.newContext({ baseURL, ...options })
  const page = await context.newPage()

  try {
    await page.goto('/')
    await expect(page.locator('[data-horizontal-story]')).not.toHaveAttribute(
      'data-horizontal-state',
    )
    await assertNoPageOverflow(page)
    await assertCoreSections(page)
  } finally {
    await context.close()
  }
}

const captureFullPage = async (page: Page, name: string) => {
  await page.addStyleTag({
    content:
      '[class*="content-visibility:auto"] { content-visibility: visible !important; }',
  })
  const dimensions = await page.evaluate(() => ({
    height: document.documentElement.scrollHeight,
    width: document.documentElement.clientWidth,
  }))

  if (dimensions.height <= 30_000) {
    await page.screenshot({
      fullPage: true,
      path: `artifacts/${name}.png`,
      scale: 'css',
    })
    return
  }

  const segmentHeight = 16_000
  const segmentCount = Math.ceil(dimensions.height / segmentHeight)
  for (let segment = 0; segment < segmentCount; segment += 1) {
    const y = segment * segmentHeight
    await page.screenshot({
      clip: {
        x: 0,
        y,
        width: dimensions.width,
        height: Math.min(segmentHeight, dimensions.height - y),
      },
      path: `artifacts/${name}-segment-${String(segment + 1).padStart(2, '0')}.png`,
      scale: 'css',
    })
  }
}

const assertNoJavaScriptContext = async (
  browser: Browser,
  baseURL: string | undefined,
) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 320, height: 900 },
  })
  const page = await context.newPage()

  try {
    await page.goto('/')
    await assertNoPageOverflow(page)
    await assertCoreSections(page)
    await expect(page.locator('[data-horizontal-story]')).not.toHaveAttribute(
      'data-horizontal-state',
    )
    await expect(page.locator('#technology-graph-fallback')).toBeVisible()
  } finally {
    await context.close()
  }
}
