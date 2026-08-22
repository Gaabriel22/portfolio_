import { describe, expect, it } from 'vitest'

import robots from '@/app/robots'
import sitemap from '@/app/sitemap'
import { rootMetadata } from '@/lib/seo/metadata'
import { siteConfig } from '@/lib/seo/site'

describe('SEO metadata', () => {
  it('uses one canonical production origin across search and social fields', () => {
    expect(rootMetadata).toMatchObject({
      metadataBase: new URL(siteConfig.url),
      title: siteConfig.title,
      description: siteConfig.description,
      alternates: { canonical: '/' },
      robots: { index: true, follow: true },
      openGraph: {
        type: 'website',
        url: siteConfig.url,
        title: siteConfig.title,
        description: siteConfig.description,
        locale: 'pt_BR',
        images: [
          {
            url: `${siteConfig.url}/opengraph-image`,
            width: 1200,
            height: 630,
            type: 'image/png',
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: siteConfig.title,
        description: siteConfig.description,
        images: [`${siteConfig.url}/opengraph-image`],
      },
    })

    expect(JSON.stringify(rootMetadata)).not.toMatch(
      /localhost|vercel\.app\/tmp/i,
    )
  })

  it('declares permanent browser and Apple icons', () => {
    expect(rootMetadata.icons).toEqual({
      icon: [{ url: '/icon', type: 'image/png', sizes: '64x64' }],
      apple: [{ url: '/apple-icon', type: 'image/png', sizes: '180x180' }],
    })
  })

  it('publishes only the canonical homepage and allows ordinary and OpenAI search crawlers', () => {
    expect(robots()).toEqual({
      rules: [
        { userAgent: '*', allow: '/' },
        { userAgent: 'OAI-SearchBot', allow: '/' },
      ],
      sitemap: `${siteConfig.url}/sitemap.xml`,
      host: siteConfig.url,
    })
    expect(sitemap()).toEqual([
      {
        url: siteConfig.url,
        changeFrequency: 'monthly',
        priority: 1,
      },
    ])
  })
})
