import AxeBuilder from '@axe-core/playwright'

import { expect, test } from './fixtures'

test('starter renders without browser or accessibility errors', async ({
  page,
  browserHealth,
}) => {
  await page.goto('/')

  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

  const accessibility = await new AxeBuilder({ page }).analyze()
  expect(accessibility.violations).toEqual([])
  expect(browserHealth.errors).toEqual([])
})

test('@visual captures deterministic starter baseline', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveScreenshot('starter-home.png', { fullPage: true })
})
