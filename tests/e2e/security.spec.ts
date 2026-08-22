import { isAllowedPublicUrl } from '../../lib/security/trusted-origins'
import { expect, test } from './fixtures'

const expectedCspHeader =
  process.env.SECURITY_CSP_REPORT_ONLY === '1'
    ? 'content-security-policy-report-only'
    : 'content-security-policy'
const unexpectedCspHeader =
  expectedCspHeader === 'content-security-policy'
    ? 'content-security-policy-report-only'
    : 'content-security-policy'

test('production responses expose the required security policy', async ({
  request,
}) => {
  for (const path of ['/', '/robots.txt', '/opengraph-image', '/icon']) {
    const response = await request.get(path)
    const headers = response.headers()
    const policy = headers[expectedCspHeader]

    expect(response.status(), path).toBe(200)
    expect(headers[unexpectedCspHeader], path).toBeUndefined()
    expect(policy, path).toContain("default-src 'self'")
    expect(policy, path).toContain("script-src-attr 'none'")
    expect(policy, path).toContain("object-src 'none'")
    expect(policy, path).toContain("frame-ancestors 'none'")
    expect(policy, path).not.toContain("'unsafe-eval'")
    expect(headers['strict-transport-security'], path).toBe(
      'max-age=31536000; includeSubDomains',
    )
    expect(headers['x-content-type-options'], path).toBe('nosniff')
    expect(headers['referrer-policy'], path).toBe('no-referrer')
    expect(headers['permissions-policy'], path).toContain('camera=()')
    expect(headers['x-frame-options'], path).toBe('DENY')
  }
})

test('full page flow has no policy, mixed-content, or network violation', async ({
  page,
  browserHealth,
  baseURL,
}) => {
  const unexpectedRequests: string[] = []
  const origin = new URL(baseURL ?? 'http://127.0.0.1:3100').origin

  await page.addInitScript(() => {
    const securityWindow = window as typeof window & {
      __cspViolations?: string[]
    }
    securityWindow.__cspViolations = []
    document.addEventListener('securitypolicyviolation', (event) => {
      securityWindow.__cspViolations?.push(
        `${event.effectiveDirective}: ${event.blockedURI}`,
      )
    })
  })

  page.on('request', (request) => {
    const url = new URL(request.url())
    if (!['data:', 'blob:'].includes(url.protocol) && url.origin !== origin) {
      unexpectedRequests.push(request.url())
    }
  })

  await page.goto('/')
  const technologyControl = page.getByRole('button', { name: 'TypeScript' })
  if ((await technologyControl.count()) > 0) {
    await technologyControl.evaluate((element) =>
      (element as HTMLElement).click(),
    )
  }
  await page.locator('#projetos').scrollIntoViewIfNeeded()
  await page.locator('#contato').scrollIntoViewIfNeeded()
  await expect(page.getByRole('heading', { level: 2 }).last()).toBeVisible()

  const violations = await page.evaluate(() => {
    const securityWindow = window as typeof window & {
      __cspViolations?: string[]
    }
    return securityWindow.__cspViolations ?? []
  })
  const mixedContent = await page
    .locator('[src^="http:"], [href^="http:"]')
    .count()
  const cookies = await page.context().cookies()

  expect(violations).toEqual([])
  expect(unexpectedRequests).toEqual([])
  expect(mixedContent).toBe(0)
  expect(cookies).toEqual([])
  expect(browserHealth.errors).toEqual([])
})

test('external links remain descriptive, isolated, and trusted', async ({
  page,
}) => {
  await page.goto('/')

  const externalLinks = page.locator('a[target="_blank"]')
  const count = await externalLinks.count()
  expect(count).toBeGreaterThan(0)

  for (let index = 0; index < count; index += 1) {
    const link = externalLinks.nth(index)
    const href = await link.getAttribute('href')
    const accessibleName = await link.getAttribute('aria-label')

    expect(href).not.toBeNull()
    expect(isAllowedPublicUrl(new URL(href ?? '')), href ?? '').toBe(true)
    await expect(link).toHaveAttribute('rel', /\bnoopener\b/)
    await expect(link).toHaveAttribute('rel', /\bnoreferrer\b/)
    expect(
      (accessibleName ?? (await link.textContent()) ?? '').trim(),
    ).not.toBe('')
  }
})
