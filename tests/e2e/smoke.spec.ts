import AxeBuilder from '@axe-core/playwright'

import { expect, test } from './fixtures'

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
      page.getByText('Contratos para componentes e estados de interface'),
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
        'Transformo problemas complexos em produtos digitais claros, rápidos e confiáveis.',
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
