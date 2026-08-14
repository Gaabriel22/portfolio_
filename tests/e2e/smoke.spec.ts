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

test('@visual captures the responsive shell matrix', async ({
  page,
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
      path: `artifacts/checkpoint-04-shell-${viewport.name}.png`,
      fullPage: true,
    })
  }

  expect(browserHealth.errors).toEqual([])
})
