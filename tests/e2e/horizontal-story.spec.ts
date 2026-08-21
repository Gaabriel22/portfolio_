import type { Browser, Page } from '@playwright/test'

import { expect, test } from './fixtures'

test.use({ video: 'off' })

type StoryMetrics = {
  distance: number
  start: number
}

const story = (page: Page) => page.locator('[data-horizontal-story]')
const stage = (page: Page) => page.locator('[data-horizontal-stage]')
const track = (page: Page) => page.locator('[data-horizontal-track]')

const openHorizontalStory = async (page: Page) => {
  await page.goto('/')
  await story(page).evaluate((node) => {
    const top = node.getBoundingClientRect().top + window.scrollY
    window.scrollTo(0, Math.max(0, top - 1100))
  })
  await expect(story(page)).toHaveAttribute('data-horizontal-state', 'ready')
}

const getStoryMetrics = (page: Page) =>
  stage(page).evaluate((node): StoryMetrics => {
    const storyTrack = node.querySelector<HTMLElement>(
      '[data-horizontal-track]',
    )!
    const pinSpacer = node.parentElement!

    return {
      distance: storyTrack.scrollWidth - node.clientWidth,
      start: pinSpacer.getBoundingClientRect().top + window.scrollY,
    }
  })

const getTrackX = (page: Page) =>
  track(page).evaluate((node) => {
    const transform = getComputedStyle(node).transform
    return transform === 'none' ? 0 : new DOMMatrix(transform).m41
  })

const scrollToProgress = async (
  page: Page,
  metrics: StoryMetrics,
  progress: number,
) => {
  await page.evaluate(
    ({ start, distance, progress }) => {
      window.scrollTo(0, start + distance * progress)
    },
    { ...metrics, progress },
  )
}

test('horizontal story enters, advances, exits, and reverses predictably', async ({
  page,
  browserHealth,
}, testInfo) => {
  test.skip(
    testInfo.project.name === 'chromium-mobile' ||
      testInfo.project.name === 'chromium-reduced-motion',
  )
  await openHorizontalStory(page)

  const metrics = await getStoryMetrics(page)
  expect(metrics.distance).toBeGreaterThan(3000)

  await scrollToProgress(page, metrics, 0)
  await expect.poll(() => getTrackX(page)).toBeGreaterThan(-2)

  await scrollToProgress(page, metrics, 0.5)
  await expect
    .poll(() => getTrackX(page))
    .toBeLessThan(-metrics.distance * 0.45)
  await expect
    .poll(() => getTrackX(page))
    .toBeGreaterThan(-metrics.distance * 0.55)

  await scrollToProgress(page, metrics, 1)
  await expect
    .poll(() => getTrackX(page))
    .toBeLessThan(-metrics.distance * 0.98)

  await scrollToProgress(page, metrics, 0.25)
  await expect.poll(() => getTrackX(page)).toBeLessThan(-metrics.distance * 0.2)
  await expect
    .poll(() => getTrackX(page))
    .toBeGreaterThan(-metrics.distance * 0.3)

  const contactHeading = page.getByRole('heading', {
    name: 'Quer construir ou evoluir um produto digital?',
  })
  await contactHeading.scrollIntoViewIfNeeded()
  await expect(contactHeading).toBeVisible()
  expect(browserHealth.errors).toEqual([])
})

test('keyboard focus reveals each linked panel in unchanged DOM order', async ({
  page,
  browserHealth,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop')
  await openHorizontalStory(page)
  const metrics = await getStoryMetrics(page)
  const links = story(page).getByRole('link')

  await links.nth(0).focus()
  await expect(links.nth(0)).toBeFocused()

  for (let index = 1; index < 4; index += 1) {
    await page.keyboard.press('Tab')
    await expect(links.nth(index)).toBeFocused()
    await expect(links.nth(index)).toBeInViewport()
    await expect
      .poll(() => getTrackX(page))
      .toBeLessThanOrEqual(-(metrics.distance * index) / 3 + 2)
  }

  for (let index = 2; index >= 0; index -= 1) {
    await page.keyboard.press('Shift+Tab')
    await expect(links.nth(index)).toBeFocused()
    await expect(links.nth(index)).toBeInViewport()
  }

  expect(browserHealth.errors).toEqual([])
})

test('resize removes pinning and stale transforms immediately', async ({
  page,
  browserHealth,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop')
  await openHorizontalStory(page)
  await page.setViewportSize({ width: 900, height: 900 })

  await expect(story(page)).not.toHaveAttribute('data-horizontal-state')
  await expect.poll(() => getTrackX(page)).toBe(0)
  await expect(page.locator('.pin-spacer')).toHaveCount(0)
  expect(browserHealth.errors).toEqual([])
})

test('mobile, touch, and reduced-motion contexts keep native vertical flow', async ({
  page,
  browser,
  baseURL,
  browserHealth,
}, testInfo) => {
  if (testInfo.project.name === 'chromium-mobile') {
    await page.goto('/')
    await expect(story(page)).not.toHaveAttribute('data-horizontal-state')
    await expect(stage(page)).toHaveCSS('overflow', 'visible')
  } else if (testInfo.project.name === 'chromium-reduced-motion') {
    await page.goto('/')
    await expect(story(page)).not.toHaveAttribute('data-horizontal-state')
  } else if (testInfo.project.name === 'chromium-desktop') {
    await assertTouchFallback(browser, baseURL)
  } else {
    test.skip()
  }

  expect(browserHealth.errors).toEqual([])
})

const assertTouchFallback = async (browser: Browser, baseURL?: string) => {
  const context = await browser.newContext({
    baseURL,
    hasTouch: true,
    viewport: { width: 1440, height: 900 },
  })
  const touchPage = await context.newPage()

  try {
    await touchPage.goto('/')
    await expect(story(touchPage)).not.toHaveAttribute('data-horizontal-state')
  } finally {
    await context.close()
  }
}

test('no-JavaScript HTML preserves all panels and links in vertical order', async ({
  browser,
  baseURL,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop')
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
  })
  const staticPage = await context.newPage()

  try {
    await staticPage.goto('/')
    await expect(story(staticPage)).not.toHaveAttribute('data-horizontal-state')
    await expect(
      story(staticPage).locator('[data-horizontal-panel]'),
    ).toHaveCount(4)
    await expect(story(staticPage).getByRole('link')).toHaveCount(4)
  } finally {
    await context.close()
  }
})

test('@profile horizontal sequence avoids long tasks, layout shift, and frame loss', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop')
  await page.addInitScript(() => {
    const metrics = {
      layoutShifts: [] as Array<{ startTime: number; value: number }>,
      longTasks: [] as Array<{ duration: number; startTime: number }>,
    }
    ;(
      window as Window & {
        __horizontalMetrics?: typeof metrics
      }
    ).__horizontalMetrics = metrics

    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (
          !(entry as PerformanceEntry & { hadRecentInput?: boolean })
            .hadRecentInput
        ) {
          metrics.layoutShifts.push({
            startTime: entry.startTime,
            value: (entry as PerformanceEntry & { value: number }).value,
          })
        }
      }
    }).observe({ type: 'layout-shift', buffered: true })

    new PerformanceObserver((list) => {
      metrics.longTasks.push(
        ...list.getEntries().map((entry) => ({
          duration: entry.duration,
          startTime: entry.startTime,
        })),
      )
    }).observe({ type: 'longtask', buffered: true })
  })

  await openHorizontalStory(page)
  const metrics = await getStoryMetrics(page)
  const profile = await page.evaluate(async ({ start, distance }) => {
    const measurements = (
      window as Window & {
        __horizontalMetrics?: {
          layoutShifts: Array<{ startTime: number; value: number }>
          longTasks: Array<{ duration: number; startTime: number }>
        }
      }
    ).__horizontalMetrics!

    const sampleFrames = (duration: number, advance = false) =>
      new Promise<number>((resolve) => {
        const frames: number[] = []
        const began = performance.now()
        const step = (time: number) => {
          frames.push(time)
          const progress = Math.min((time - began) / duration, 1)
          if (advance) window.scrollTo(0, start + distance * progress)
          if (progress < 1) {
            requestAnimationFrame(step)
            return
          }

          const elapsed = frames.at(-1)! - frames[0]
          resolve(((frames.length - 1) * 1000) / elapsed)
        }
        requestAnimationFrame(step)
      })

    window.scrollTo(0, start + 2)
    const baselineFps = await sampleFrames(700)
    const measurementStart = performance.now()
    const fps = await sampleFrames(2800, true)

    return {
      baselineFps,
      fps,
      normalizedFps: (fps / baselineFps) * 60,
      layoutShift: measurements.layoutShifts
        .filter((entry) => entry.startTime >= measurementStart)
        .reduce((total, entry) => total + entry.value, 0),
      longTasks: measurements.longTasks
        .filter((entry) => entry.startTime >= measurementStart)
        .map((entry) => entry.duration),
    }
  }, metrics)

  process.stdout.write(`\nHORIZONTAL_PROFILE ${JSON.stringify(profile)}\n`)
  expect(profile.layoutShift).toBe(0)
  expect(profile.longTasks.filter((duration) => duration > 50)).toEqual([])
  expect(profile.normalizedFps).toBeGreaterThanOrEqual(55)
})

test('@profile mobile emulation keeps the vertical fallback responsive', async ({
  browser,
  baseURL,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop')
  const context = await browser.newContext({
    baseURL,
    deviceScaleFactor: 2.625,
    hasTouch: true,
    isMobile: true,
    viewport: { width: 412, height: 915 },
  })
  const mobilePage = await context.newPage()

  try {
    await mobilePage.addInitScript(() => {
      const metrics = {
        layoutShifts: [] as Array<{ startTime: number; value: number }>,
        longTasks: [] as Array<{ duration: number; startTime: number }>,
      }
      ;(
        window as Window & { __mobileStoryMetrics?: typeof metrics }
      ).__mobileStoryMetrics = metrics

      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (
            !(entry as PerformanceEntry & { hadRecentInput?: boolean })
              .hadRecentInput
          ) {
            metrics.layoutShifts.push({
              startTime: entry.startTime,
              value: (entry as PerformanceEntry & { value: number }).value,
            })
          }
        }
      }).observe({ type: 'layout-shift', buffered: true })
      new PerformanceObserver((list) => {
        metrics.longTasks.push(
          ...list.getEntries().map((entry) => ({
            duration: entry.duration,
            startTime: entry.startTime,
          })),
        )
      }).observe({ type: 'longtask', buffered: true })
    })

    await mobilePage.goto('/')
    await expect(story(mobilePage)).not.toHaveAttribute('data-horizontal-state')
    const profile = await story(mobilePage).evaluate(async (node) => {
      const measurements = (
        window as Window & {
          __mobileStoryMetrics?: {
            layoutShifts: Array<{ startTime: number; value: number }>
            longTasks: Array<{ duration: number; startTime: number }>
          }
        }
      ).__mobileStoryMetrics!
      const start = node.getBoundingClientRect().top + window.scrollY
      const distance = node.scrollHeight - window.innerHeight

      const sampleFrames = (duration: number, advance = false) =>
        new Promise<number>((resolve) => {
          const frames: number[] = []
          const began = performance.now()
          const step = (time: number) => {
            frames.push(time)
            const progress = Math.min((time - began) / duration, 1)
            if (advance) window.scrollTo(0, start + distance * progress)
            if (progress < 1) {
              requestAnimationFrame(step)
              return
            }

            const elapsed = frames.at(-1)! - frames[0]
            resolve(((frames.length - 1) * 1000) / elapsed)
          }
          requestAnimationFrame(step)
        })

      window.scrollTo(0, start)
      const baselineFps = await sampleFrames(700)
      const measurementStart = performance.now()
      const fps = await sampleFrames(2800, true)

      return {
        baselineFps,
        fps,
        normalizedFps: (fps / baselineFps) * 60,
        layoutShift: measurements.layoutShifts
          .filter((entry) => entry.startTime >= measurementStart)
          .reduce((total, entry) => total + entry.value, 0),
        longTasks: measurements.longTasks
          .filter((entry) => entry.startTime >= measurementStart)
          .map((entry) => entry.duration),
      }
    })

    process.stdout.write(`\nMOBILE_STORY_PROFILE ${JSON.stringify(profile)}\n`)
    expect(profile.layoutShift).toBe(0)
    expect(profile.longTasks.filter((duration) => duration > 50)).toEqual([])
    expect(profile.normalizedFps).toBeGreaterThanOrEqual(55)
  } finally {
    await context.close()
  }
})

test('@visual captures horizontal story progress and fallback states', async ({
  page,
  browserHealth,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'chromium-desktop')
  await page.setViewportSize({ width: 1440, height: 900 })
  await openHorizontalStory(page)
  const metrics = await getStoryMetrics(page)

  for (const [name, progress] of [
    ['entry', 0],
    ['midpoint-01', 0.33],
    ['midpoint-02', 0.66],
    ['exit', 1],
    ['reverse', 0.4],
  ] as const) {
    await scrollToProgress(page, metrics, progress)
    await page.waitForTimeout(120)
    await page.screenshot({
      path: `artifacts/checkpoint-11-horizontal-${name}.png`,
    })
  }

  const secondLink = story(page).getByRole('link').nth(1)
  await secondLink.focus()
  await expect(secondLink).toBeInViewport()
  await page.screenshot({
    path: 'artifacts/checkpoint-11-horizontal-focus.png',
  })

  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  await story(page).evaluate((node) => {
    window.scrollTo(0, node.getBoundingClientRect().top + window.scrollY)
  })
  await page.screenshot({
    path: 'artifacts/checkpoint-11-horizontal-mobile.png',
  })

  await page.setViewportSize({ width: 720, height: 900 })
  await page.goto('/')
  await story(page).evaluate((node) => {
    window.scrollTo(0, node.getBoundingClientRect().top + window.scrollY)
  })
  await page.screenshot({
    path: 'artifacts/checkpoint-11-horizontal-high-zoom.png',
  })

  await page.setViewportSize({ width: 1440, height: 900 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await story(page).evaluate((node) => {
    window.scrollTo(0, node.getBoundingClientRect().top + window.scrollY)
  })
  await page.screenshot({
    path: 'artifacts/checkpoint-11-horizontal-reduced-motion.png',
  })

  expect(browserHealth.errors).toEqual([])
})
