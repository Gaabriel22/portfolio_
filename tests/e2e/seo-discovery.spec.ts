import { expect, test } from './fixtures'

const canonicalOrigin = 'https://gabrielamaral.vercel.app'

test('crawler receives complete canonical metadata without JavaScript', async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
    userAgent: 'OAI-SearchBot',
  })
  const page = await context.newPage()

  try {
    const response = await page.goto('/')
    expect(response?.status()).toBe(200)
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR')
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      canonicalOrigin,
    )
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      /Gabriel Amaral.*desenvolvedor Full Stack/i,
    )
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      'content',
      canonicalOrigin,
    )
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      new RegExp(`^${canonicalOrigin}/opengraph-image(?:\\?.+)?$`),
    )
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      'content',
      'summary_large_image',
    )
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Gabriel Amaral',
    )
    await expect(page.locator('[data-selected-project]')).toHaveCount(3)

    const html = await page.content()
    expect(html).not.toMatch(/localhost|create next app|next\.svg/i)
  } finally {
    await context.close()
  }
})

test('discovery routes expose the canonical origin and permanent images', async ({
  request,
}) => {
  const robots = await request.get('/robots.txt')
  expect(robots.status()).toBe(200)
  expect(await robots.text()).toContain('User-Agent: OAI-SearchBot')
  expect(await robots.text()).toContain('Allow: /')
  expect(await robots.text()).toContain(
    `Sitemap: ${canonicalOrigin}/sitemap.xml`,
  )

  const sitemap = await request.get('/sitemap.xml')
  expect(sitemap.status()).toBe(200)
  expect(await sitemap.text()).toContain(`<loc>${canonicalOrigin}</loc>`)

  for (const path of ['/opengraph-image', '/icon', '/apple-icon']) {
    const image = await request.get(path)
    expect(image.status()).toBe(200)
    expect(image.headers()['content-type']).toContain('image/png')
    expect((await image.body()).byteLength).toBeGreaterThan(500)
  }
})

test('server-rendered JSON-LD matches visible projects and stable identities', async ({
  page,
}) => {
  await page.goto('/')

  const jsonLd = await page
    .locator('script[type="application/ld+json"]')
    .textContent()
  expect(jsonLd).not.toBeNull()
  const data = JSON.parse(jsonLd ?? '{}') as {
    '@context': string
    '@graph': Array<Record<string, unknown>>
  }
  const creativeWorks = data['@graph'].filter(
    (node) => node['@type'] === 'CreativeWork',
  )

  expect(data['@context']).toBe('https://schema.org')
  expect(data['@graph'].map((node) => node['@id']).filter(Boolean)).toEqual(
    expect.arrayContaining([
      `${canonicalOrigin}/#person`,
      `${canonicalOrigin}/#website`,
      `${canonicalOrigin}/#profile-page`,
    ]),
  )
  expect(creativeWorks.map((work) => work.name)).toEqual([
    'Atlasia',
    'NestJS Hexagonal Boilerplate',
    'Faro Energia',
  ])

  for (const work of creativeWorks) {
    await expect(
      page.locator(`[data-selected-project]:has-text("${work.name}")`),
    ).toHaveCount(1)
  }
})
