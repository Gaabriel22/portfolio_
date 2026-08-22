import AxeBuilder from '@axe-core/playwright'
import type { Page } from '@playwright/test'

import { expect, test } from './fixtures'

const openInteractiveGraph = async (page: Page) => {
  await page.goto('/')
  await page.locator('#stack').scrollIntoViewIfNeeded()
  await expect(page.locator('#technology-graph-canvas')).toHaveAttribute(
    'data-graph-ready',
    'true',
  )
}

test('shell renders without browser or accessibility errors', async ({
  page,
  browserHealth,
}) => {
  await page.goto('/')

  await expect(page).toHaveTitle('Gabriel Amaral | Desenvolvedor Full Stack')
  await expect(
    page.getByRole('heading', { level: 1, name: 'Gabriel Amaral' }),
  ).toBeVisible()
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')

  const accessibility = await new AxeBuilder({ page }).analyze()
  expect(accessibility.violations).toEqual([])
  expect(browserHealth.errors).toEqual([])
})

test('skip link moves keyboard focus to the main content', async ({
  page,
  browserName,
}) => {
  await page.goto('/')

  const skipLink = page.getByRole('link', {
    name: 'Ir para o conteúdo principal',
  })
  if (browserName === 'webkit') {
    await skipLink.focus()
  } else {
    await page.keyboard.press('Tab')
  }
  await expect(skipLink).toBeFocused()
  await expect(skipLink).toBeVisible()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
})

test('shell does not create page-level horizontal overflow', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await page.goto('/')

  const dimensions = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }))

  expect(dimensions.scrollWidth).toBeLessThanOrEqual(dimensions.clientWidth)
})

test('hero content and actions are available without JavaScript', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
  })
  const page = await context.newPage()

  try {
    await page.goto('/')
    await expect(
      page.getByRole('heading', { level: 1, name: 'Gabriel Amaral' }),
    ).toBeVisible()
    await expect(
      page.getByRole('link', { name: 'Conhecer meu trabalho' }),
    ).toBeVisible()
    await expect(
      page.getByRole('link', { name: 'Conversar sobre um projeto' }),
    ).toBeVisible()
    await expect(page.getByText('INAC Sistemas')).toBeVisible()
    await expect(page.getByText('Supermercado Castanha')).toBeVisible()
    await expect(
      page.getByText('Contratos para componentes e estados de interface', {
        exact: true,
      }),
    ).toBeAttached()
    await expect(
      page.getByRole('heading', { level: 3, name: 'Atlasia' }),
    ).toBeAttached()
    await expect(
      page.getByText(/Projeto fictício de portfólio\./),
    ).toBeAttached()
  } finally {
    await context.close()
  }
})

test('hero primary action exposes a visible focus indicator', async ({
  page,
}) => {
  await page.goto('/')

  const primaryAction = page.getByRole('link', {
    name: 'Conhecer meu trabalho',
  })
  await primaryAction.focus()
  await expect(primaryAction).toBeFocused()

  const focusStyle = await primaryAction.evaluate((element) => {
    const style = getComputedStyle(element)
    return {
      outlineStyle: style.outlineStyle,
      outlineWidth: Number.parseFloat(style.outlineWidth),
    }
  })

  expect(focusStyle.outlineStyle).not.toBe('none')
  expect(focusStyle.outlineWidth).toBeGreaterThanOrEqual(3)
})

test('hero copy and actions fit representative initial viewports', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop')

  for (const viewport of [
    { width: 390, height: 844 },
    { width: 1440, height: 900 },
  ]) {
    await page.setViewportSize(viewport)
    await page.goto('/')

    const controls = [
      page.getByRole('heading', { level: 1 }),
      page.getByText(
        'Desenvolvo aplicações web, APIs e automações que conectam interface, dados e operação.',
      ),
      page.getByRole('link', { name: 'Conhecer meu trabalho' }),
      page.getByRole('link', { name: 'Conversar sobre um projeto' }),
    ]

    for (const control of controls) {
      const bounds = await control.boundingBox()
      expect(bounds).not.toBeNull()
      expect((bounds?.y ?? 0) + (bounds?.height ?? 0)).toBeLessThanOrEqual(
        viewport.height,
      )
    }
  }
})

test('technology graph supports preview, persistent selection, replacement, and dismissal', async ({
  page,
  browserHealth,
}, testInfo) => {
  test.skip(testInfo.project.name === 'chromium-mobile')

  await openInteractiveGraph(page)

  const nest = page.getByRole('button', { name: 'NestJS', exact: true })
  const prisma = page.getByRole('button', { name: 'Prisma', exact: true })
  const explanation = page.locator('[data-graph-explanation-title]')
  const nestPrismaRoute = page.locator('[data-graph-route="nestjs-prisma"]')

  await nest.hover()
  await expect(explanation).toHaveText('NestJS')
  await expect(nest).toHaveAttribute('aria-pressed', 'false')
  await expect(nest).toHaveAttribute('data-state', 'selected')
  await expect(nestPrismaRoute).toHaveAttribute('data-state', 'related')

  await prisma.focus()
  await expect(explanation).toHaveText('Prisma')

  await nest.click()
  await expect(nest).toHaveAttribute('aria-pressed', 'true')
  await prisma.press('Space')
  await expect(prisma).toHaveAttribute('aria-pressed', 'true')
  await expect(nest).toHaveAttribute('aria-pressed', 'false')

  await page.keyboard.press('Escape')
  await expect(prisma).toHaveAttribute('aria-pressed', 'false')
  await expect(
    page.getByRole('button', { name: 'Limpar seleção' }),
  ).toBeHidden()
  expect(browserHealth.errors).toEqual([])
})

test('technology graph supports touch selection on a wide touch viewport', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-mobile')

  await page.setViewportSize({ width: 1280, height: 900 })
  await openInteractiveGraph(page)

  const nest = page.getByRole('button', { name: 'NestJS', exact: true })
  const prisma = page.getByRole('button', { name: 'Prisma', exact: true })

  await nest.tap()
  await expect(nest).toHaveAttribute('aria-pressed', 'true')
  await expect(page.locator('[data-graph-explanation-title]')).toHaveText(
    'NestJS',
  )

  await prisma.tap()
  await expect(prisma).toHaveAttribute('aria-pressed', 'true')
  await expect(nest).toHaveAttribute('aria-pressed', 'false')
  await page.getByRole('button', { name: 'Limpar seleção' }).tap()
  await expect(prisma).toHaveAttribute('aria-pressed', 'false')
})

test('reduced motion keeps graph state changes static', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-reduced-motion')

  await openInteractiveGraph(page)
  const nest = page.getByRole('button', { name: 'NestJS', exact: true })
  await nest.click()

  await expect(nest).toHaveAttribute('data-state', 'selected')
  await expect(
    page.locator('[data-graph-route="nestjs-prisma"]'),
  ).toHaveAttribute('data-state', 'related')
  await expect
    .poll(() => nest.evaluate((element) => getComputedStyle(element).transform))
    .toBe('none')
})

test('graph interaction stays free of layout shifts and long tasks', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop')

  await page.addInitScript(() => {
    const metrics = { layoutShift: 0, longTasks: [] as number[] }
    ;(
      window as Window & {
        __graphMetrics?: typeof metrics
      }
    ).__graphMetrics = metrics

    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        metrics.layoutShift += (
          entry as PerformanceEntry & { value: number }
        ).value
      }
    }).observe({ type: 'layout-shift', buffered: true })

    new PerformanceObserver((list) => {
      metrics.longTasks.push(
        ...list.getEntries().map((entry) => entry.duration),
      )
    }).observe({ type: 'longtask', buffered: true })
  })

  await openInteractiveGraph(page)
  await page.evaluate(() => {
    const metrics = (
      window as Window & {
        __graphMetrics?: { layoutShift: number; longTasks: number[] }
      }
    ).__graphMetrics
    if (!metrics) return
    metrics.layoutShift = 0
    metrics.longTasks = []
  })
  const nest = page.getByRole('button', { name: 'NestJS', exact: true })
  const prisma = page.getByRole('button', { name: 'Prisma', exact: true })
  await nest.hover()
  await prisma.focus()
  await prisma.click()
  await nest.click()
  await page.keyboard.press('Escape')
  await page.evaluate(
    () =>
      new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      ),
  )

  const metrics = await page.evaluate(
    () =>
      (
        window as Window & {
          __graphMetrics?: { layoutShift: number; longTasks: number[] }
        }
      ).__graphMetrics ?? { layoutShift: -1, longTasks: [-1] },
  )

  expect(metrics.layoutShift).toBe(0)
  expect(metrics.longTasks).toEqual([])
})

test('selected work exposes ordered evidence and safe public verification', async ({
  page,
}) => {
  await page.goto('/')

  const projects = page.locator('[data-selected-project]')
  await expect(projects).toHaveCount(3)
  await expect(projects.nth(0)).toHaveAttribute(
    'data-selected-project',
    'atlasia',
  )
  await expect(projects.nth(1)).toHaveAttribute(
    'data-selected-project',
    'nestjs-hexagonal-boilerplate',
  )
  await expect(projects.nth(2)).toHaveAttribute(
    'data-selected-project',
    'faro-energia',
  )
  await expect(page.getByText('4 camadas de teste')).toBeVisible()

  const disclosure = page.getByText(/Projeto fictício de portfólio\./)
  await expect(disclosure).toBeVisible()
  const faro = page.locator('[data-selected-project="faro-energia"]')
  await expect(faro).toHaveAttribute(
    'aria-describedby',
    /faro-energia-disclosure/,
  )

  const repository = page.getByRole('link', {
    name: 'Ver repositório do Atlasia no GitHub',
  })
  await expect(repository).toHaveAttribute(
    'href',
    'https://github.com/Gaabriel22/atlasia',
  )
  await expect(repository).toHaveAttribute('target', '_blank')
  await expect(repository).toHaveAttribute('rel', 'noopener noreferrer')
})

test('contact paths are safe, ordered, and submit no visitor data', async ({
  page,
  browserName,
  browserHealth,
}) => {
  const submissions: string[] = []
  page.on('request', (request) => {
    if (request.method() !== 'GET') {
      submissions.push(`${request.method()} ${request.url()}`)
    }
  })

  await page.goto('/')
  const contact = page.locator('#contato')
  await contact.scrollIntoViewIfNeeded()

  const email = page.getByRole('link', {
    name: /E-mail gabrielvieira2205@gmail\.com/i,
  })
  const linkedin = page.getByRole('link', {
    name: 'Ver perfil de Gabriel Amaral no LinkedIn',
  })
  const github = page.getByRole('link', {
    name: 'Ver projetos de Gabriel Amaral no GitHub',
  })

  await expect(email).toHaveAttribute(
    'href',
    'mailto:gabrielvieira2205@gmail.com',
  )
  await expect(linkedin).toHaveAttribute('target', '_blank')
  await expect(linkedin).toHaveAttribute('rel', 'noopener noreferrer')
  await expect(github).toHaveAttribute('target', '_blank')
  await expect(github).toHaveAttribute('rel', 'noopener noreferrer')
  await expect(contact.locator('form')).toHaveCount(0)

  await expect(contact.getByRole('link')).toHaveCount(3)
  await expect(contact.getByRole('link').nth(0)).toHaveAttribute(
    'href',
    'mailto:gabrielvieira2205@gmail.com',
  )
  await expect(contact.getByRole('link').nth(1)).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/gabrielamaral22/',
  )
  await expect(contact.getByRole('link').nth(2)).toHaveAttribute(
    'href',
    'https://github.com/Gaabriel22',
  )

  await email.focus()
  await expect(email).toBeFocused()
  if (browserName === 'webkit') {
    // WebKit follows Safari's default preference and skips links during Tab
    // traversal. DOM order is asserted above; direct focus verifies operability.
    await linkedin.focus()
    await expect(linkedin).toBeFocused()
    await github.focus()
    await expect(github).toBeFocused()
  } else {
    await page.keyboard.press('Tab')
    await expect(linkedin).toBeFocused()
    await page.keyboard.press('Tab')
    await expect(github).toBeFocused()
  }
  expect(await page.evaluate(() => window.scrollX)).toBe(0)

  const focusStyle = await github.evaluate((element) => {
    const style = getComputedStyle(element)
    return {
      outlineStyle: style.outlineStyle,
      outlineWidth: Number.parseFloat(style.outlineWidth),
    }
  })

  expect(focusStyle.outlineStyle).not.toBe('none')
  expect(focusStyle.outlineWidth).toBeGreaterThanOrEqual(3)
  expect(submissions).toEqual([])
  expect(browserHealth.errors).toEqual([])
})

test('page reveals settle once and never hide keyboard focus', async ({
  page,
  browserHealth,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop')

  await page.goto('/')
  const selectedWorkHeading = page.locator(
    '#projetos > [data-reveal="heading"]',
  )
  const heroAction = page.getByRole('link', { name: 'Conhecer meu trabalho' })
  await heroAction.focus()
  await expect(heroAction).toBeFocused()
  await expect(selectedWorkHeading).toHaveAttribute(
    'data-reveal-state',
    'queued',
  )
  await selectedWorkHeading.evaluate((node) => node.scrollIntoView())
  await expect(selectedWorkHeading).toHaveAttribute(
    'data-reveal-state',
    'settled',
  )

  await page.evaluate(() => window.scrollTo(0, 0))
  await selectedWorkHeading.evaluate((node) => node.scrollIntoView())
  await expect(selectedWorkHeading).toHaveAttribute(
    'data-reveal-state',
    'settled',
  )

  await expect(heroAction).toBeFocused()
  expect(browserHealth.errors).toEqual([])
})

test('reduced motion keeps every reveal fully static', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-reduced-motion')

  await page.goto('/')
  await page.getByRole('link', { name: 'Conhecer meu trabalho' }).focus()
  const reveals = page.locator('[data-reveal]')
  await expect(reveals).toHaveCount(10)
  await expect
    .poll(() =>
      reveals.evaluateAll((nodes) =>
        nodes.every(
          (node) =>
            (node as HTMLElement).dataset.revealState === 'settled' &&
            getComputedStyle(node).transform === 'none' &&
            getComputedStyle(node).opacity === '1',
        ),
      ),
    )
    .toBe(true)
})

test('@profile composed reveals avoid layout shifts, long tasks, and frame drops', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop')

  await page.addInitScript(() => {
    const metrics = { layoutShift: 0, longTasks: [] as number[] }
    ;(
      window as Window & {
        __revealMetrics?: typeof metrics
      }
    ).__revealMetrics = metrics

    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (
          !(entry as PerformanceEntry & { hadRecentInput?: boolean })
            .hadRecentInput
        ) {
          metrics.layoutShift += (
            entry as PerformanceEntry & { value: number }
          ).value
        }
      }
    }).observe({ type: 'layout-shift', buffered: true })

    new PerformanceObserver((list) => {
      metrics.longTasks.push(
        ...list.getEntries().map((entry) => entry.duration),
      )
    }).observe({ type: 'longtask', buffered: true })
  })

  await page.goto('/')
  await page.getByRole('link', { name: 'Conhecer meu trabalho' }).focus()
  await expect(
    page.locator('#projetos > [data-reveal="heading"]'),
  ).toHaveAttribute('data-reveal-state', 'queued')

  const profile = await page.evaluate(async () => {
    const metrics = (
      window as Window & {
        __revealMetrics?: { layoutShift: number; longTasks: number[] }
      }
    ).__revealMetrics!
    metrics.layoutShift = 0
    metrics.longTasks = []

    const sampleFrameRate = () =>
      new Promise<number>((resolve) => {
        const frames: number[] = []
        const start = performance.now()
        const step = (time: number) => {
          frames.push(time)
          if (time - start < 700) {
            requestAnimationFrame(step)
            return
          }

          const elapsed = frames.at(-1)! - frames[0]
          resolve(((frames.length - 1) * 1000) / elapsed)
        }
        requestAnimationFrame(step)
      })

    const baselineRates: number[] = []
    const frameRates: number[] = []
    for (const kind of ['heading', 'content', 'system']) {
      const node = [...document.querySelectorAll<HTMLElement>('[data-reveal]')]
        .reverse()
        .find(
          (candidate) =>
            candidate.dataset.reveal === kind &&
            candidate.dataset.revealState === 'queued',
        )
      if (!node) continue

      const top = node.getBoundingClientRect().top + scrollY
      scrollTo(0, top - innerHeight * 0.96)
      baselineRates.push(await sampleFrameRate())
      scrollTo(0, top - innerHeight * 0.72)
      frameRates.push(await sampleFrameRate())
    }

    const baselineFps =
      baselineRates.reduce((sum, value) => sum + value, 0) /
      baselineRates.length
    const fps =
      frameRates.reduce((sum, value) => sum + value, 0) / frameRates.length
    return {
      baselineFps,
      fps,
      normalizedFps: (fps / baselineFps) * 60,
      layoutShift: metrics.layoutShift,
      longTasks: metrics.longTasks,
    }
  })

  process.stdout.write(`\nREVEAL_PROFILE ${JSON.stringify(profile)}\n`)
  expect(profile.layoutShift).toBe(0)
  expect(profile.longTasks.filter((duration) => duration > 50)).toEqual([])
  expect(profile.normalizedFps).toBeGreaterThanOrEqual(55)
})

test('@visual captures the responsive shell matrix', async ({
  page,
  browser,
  baseURL,
  browserHealth,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop')

  const viewports = [
    { name: '320', width: 320, height: 720 },
    { name: 'mobile', width: 390, height: 844 },
    { name: 'tablet', width: 768, height: 1024 },
    { name: 'desktop', width: 1440, height: 900 },
    { name: 'wide', width: 2560, height: 1440 },
  ] as const

  for (const viewport of viewports) {
    await page.setViewportSize({
      width: viewport.width,
      height: viewport.height,
    })
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    await page.evaluate(async () => {
      await document.fonts.ready
    })
    await page.screenshot({
      path: `artifacts/checkpoint-05-hero-${viewport.name}.png`,
      fullPage: true,
    })
  }

  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await page.getByRole('link', { name: 'Conhecer meu trabalho' }).focus()
  await page.screenshot({ path: 'artifacts/checkpoint-05-hero-focus.png' })

  await page.emulateMedia({ forcedColors: 'active' })
  await page.screenshot({
    path: 'artifacts/checkpoint-05-hero-forced-colors.png',
    fullPage: true,
  })

  const noScriptContext = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
  })
  const noScriptPage = await noScriptContext.newPage()
  await noScriptPage.goto('/')
  await noScriptPage.screenshot({
    path: 'artifacts/checkpoint-05-hero-no-javascript.png',
    fullPage: true,
  })
  await noScriptContext.close()

  expect(browserHealth.errors).toEqual([])
})

test('@visual captures professional narrative and experience density', async ({
  page,
  browserHealth,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop')

  for (const viewport of [
    { name: 'mobile', width: 390, height: 844 },
    { name: 'desktop', width: 1440, height: 900 },
  ]) {
    await page.setViewportSize(viewport)
    await page.goto('/')
    await expect(page.locator('#experiencia')).toBeVisible()
    await page.screenshot({
      path: `artifacts/checkpoint-06-page-${viewport.name}.png`,
      fullPage: true,
    })
  }

  expect(browserHealth.errors).toEqual([])
})

test('@visual captures static graph and fallback states', async ({
  page,
  browserHealth,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop')

  const capture = async (name: string, width: number, height: number) => {
    await page.setViewportSize({ width, height })
    await page.goto('/')
    await page.locator('#stack').evaluate((section) => {
      window.scrollTo({
        top: section.getBoundingClientRect().top + window.scrollY - 72,
      })
    })

    const path = `artifacts/checkpoint-07-graph-${name}.png`

    if (width >= 1024) {
      await page.locator('[data-technology-graph]').screenshot({ path })
      return
    }

    await page.screenshot({ path })
  }

  await capture('desktop', 1440, 900)
  await capture('mobile', 390, 844)
  await capture('tablet', 820, 1180)
  await capture('zoom-200', 720, 900)
  await capture('reflow-400', 320, 720)

  await page.emulateMedia({ forcedColors: 'active' })
  await capture('forced-colors', 1440, 900)

  expect(browserHealth.errors).toEqual([])
})

test('@visual captures interactive graph states', async ({
  page,
  browser,
  baseURL,
  browserHealth,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop')

  const graph = page.locator('[data-interactive-technology-graph]')
  const nest = page.getByRole('button', { name: 'NestJS', exact: true })
  const prisma = page.getByRole('button', { name: 'Prisma', exact: true })
  const explanation = page.locator('[data-graph-explanation-title]')

  await page.setViewportSize({ width: 1440, height: 1600 })
  await openInteractiveGraph(page)
  await graph.scrollIntoViewIfNeeded()
  await graph.screenshot({
    path: 'artifacts/checkpoint-08-graph-default.png',
  })

  await nest.hover()
  await expect(explanation).toHaveText('NestJS')
  await graph.screenshot({
    path: 'artifacts/checkpoint-08-graph-hover.png',
  })

  await prisma.focus()
  await expect(explanation).toHaveText('Prisma')
  await graph.screenshot({
    path: 'artifacts/checkpoint-08-graph-focus.png',
  })

  await prisma.click()
  await expect(explanation).toHaveText('Prisma')
  await graph.screenshot({
    path: 'artifacts/checkpoint-08-graph-selected.png',
  })

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await openInteractiveGraph(page)
  await graph.scrollIntoViewIfNeeded()
  await nest.click()
  await expect(explanation).toHaveText('NestJS')
  await graph.screenshot({
    path: 'artifacts/checkpoint-08-graph-reduced-motion.png',
  })

  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' })
  await openInteractiveGraph(page)
  await graph.scrollIntoViewIfNeeded()
  await nest.focus()
  await expect(explanation).toHaveText('NestJS')
  await graph.screenshot({
    path: 'artifacts/checkpoint-08-graph-forced-colors.png',
  })

  await page.emulateMedia({ forcedColors: 'none', reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await page.screenshot({
    path: 'artifacts/checkpoint-08-graph-mobile-fallback.png',
    fullPage: true,
  })

  const touchContext = await browser.newContext({
    baseURL,
    colorScheme: 'dark',
    hasTouch: true,
    viewport: { width: 1280, height: 1400 },
  })
  const touchPage = await touchContext.newPage()
  try {
    await openInteractiveGraph(touchPage)
    await touchPage
      .locator('[data-interactive-technology-graph]')
      .scrollIntoViewIfNeeded()
    await touchPage.getByRole('button', { name: 'NestJS', exact: true }).tap()
    await expect(
      touchPage.locator('[data-graph-explanation-title]'),
    ).toHaveText('NestJS')
    await touchPage.locator('[data-interactive-technology-graph]').screenshot({
      path: 'artifacts/checkpoint-08-graph-touch-selected.png',
    })
  } finally {
    await touchContext.close()
  }

  expect(browserHealth.errors).toEqual([])
})

test('@visual captures every selected-work module on mobile and desktop', async ({
  page,
  browserHealth,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop')

  for (const viewport of [
    { name: 'mobile', width: 390, height: 844 },
    { name: 'desktop', width: 1440, height: 1600 },
  ] as const) {
    await page.setViewportSize(viewport)
    await page.goto('/')
    await page.addStyleTag({
      content:
        '.site-header { position: absolute !important; } a[href="#conteudo-principal"] { display: none !important; }',
    })

    const projects = page.locator('[data-selected-project]')
    await expect(projects).toHaveCount(3)

    for (const projectId of [
      'atlasia',
      'nestjs-hexagonal-boilerplate',
      'faro-energia',
    ]) {
      await page.locator(`[data-selected-project="${projectId}"]`).screenshot({
        path: `artifacts/checkpoint-09-${projectId}-${viewport.name}.png`,
      })
    }
  }

  expect(browserHealth.errors).toEqual([])
})

test('@visual captures reveal entry, settled, reduced-motion, and low-height states', async ({
  page,
  browserHealth,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop')

  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await page.getByRole('link', { name: 'Conhecer meu trabalho' }).focus()
  const target = page.locator('#projetos > [data-reveal="heading"]')
  await expect(target).toHaveAttribute('data-reveal-state', 'queued')
  await target.evaluate((node) => {
    const top = node.getBoundingClientRect().top + window.scrollY
    window.scrollTo(0, top - window.innerHeight * 0.78)
  })
  await expect(target).toHaveAttribute('data-reveal-state', 'entering')
  await page.screenshot({
    path: 'artifacts/checkpoint-10-reveal-entry.png',
  })
  await expect(target).toHaveAttribute('data-reveal-state', 'settled')
  await page.screenshot({
    path: 'artifacts/checkpoint-10-reveal-settled.png',
  })

  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.locator('#projetos').scrollIntoViewIfNeeded()
  await page.screenshot({
    path: 'artifacts/checkpoint-10-reveal-reduced-motion.png',
  })

  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.setViewportSize({ width: 1440, height: 540 })
  await page.goto('/')
  await page.locator('#experiencia').scrollIntoViewIfNeeded()
  await page.screenshot({
    path: 'artifacts/checkpoint-10-reveal-low-height.png',
  })

  expect(browserHealth.errors).toEqual([])
})

test('@visual captures contact composition and focus states', async ({
  page,
  browserHealth,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop')

  for (const viewport of [
    { name: 'mobile', width: 390, height: 844 },
    { name: 'desktop', width: 1440, height: 1000 },
  ] as const) {
    await page.setViewportSize(viewport)
    await page.goto('/')
    await page.addStyleTag({
      content: '.site-header { position: absolute !important; }',
    })
    const contact = page.locator('#contato')
    await contact.scrollIntoViewIfNeeded()
    await contact.screenshot({
      path: `artifacts/checkpoint-13-contact-${viewport.name}.png`,
    })
  }

  await page.setViewportSize({ width: 1440, height: 1000 })
  await page.goto('/')
  await page.addStyleTag({
    content: '.site-header { position: absolute !important; }',
  })
  const email = page.getByRole('link', {
    name: /E-mail gabrielvieira2205@gmail\.com/i,
  })
  const contact = page.locator('#contato')
  await contact.scrollIntoViewIfNeeded()
  await email.evaluate((element) => element.focus({ preventScroll: true }))
  await contact.screenshot({
    path: 'artifacts/checkpoint-13-contact-focus.png',
  })

  await page.emulateMedia({ forcedColors: 'active' })
  await contact.screenshot({
    path: 'artifacts/checkpoint-13-contact-forced-colors.png',
  })

  expect(browserHealth.errors).toEqual([])
})
