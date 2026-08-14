import { test as base, expect } from '@playwright/test'

type BrowserHealth = {
  errors: string[]
}

export const test = base.extend<{ browserHealth: BrowserHealth }>({
  browserHealth: async ({ page }, provide) => {
    const errors: string[] = []

    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(`console: ${message.text()}`)
    })
    page.on('pageerror', (error) => errors.push(`page: ${error.message}`))
    page.on('requestfailed', (request) => {
      errors.push(
        `request: ${request.method()} ${request.url()} ${request.failure()?.errorText ?? ''}`,
      )
    })

    await provide({ errors })

    expect(errors, 'browser health errors').toEqual([])
  },
})

export { expect }
