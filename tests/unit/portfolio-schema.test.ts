import { describe, expect, it } from 'vitest'

import { portfolioContent, type PortfolioContent } from '@/content'
import {
  buildPortfolioSchema,
  serializeJsonLd,
} from '@/lib/schema/portfolio-schema'
import { siteConfig } from '@/lib/seo/site'

type SchemaNode = Record<string, unknown> & {
  '@id': string
  '@type': string
}

function graphFor(content: PortfolioContent = portfolioContent) {
  return buildPortfolioSchema(content)['@graph'] as SchemaNode[]
}

describe('portfolio structured data', () => {
  it('connects stable Person, WebSite, and ProfilePage entities', () => {
    const graph = graphFor()
    const person = graph.find((node) => node['@type'] === 'Person')
    const website = graph.find((node) => node['@type'] === 'WebSite')
    const profilePage = graph.find((node) => node['@type'] === 'ProfilePage')

    expect(person).toMatchObject({
      '@id': `${siteConfig.url}/#person`,
      name: portfolioContent.profile.name,
      jobTitle: portfolioContent.profile.role,
      description: portfolioContent.profile.proposition,
      mainEntityOfPage: { '@id': `${siteConfig.url}/#profile-page` },
    })
    expect(website).toMatchObject({
      '@id': `${siteConfig.url}/#website`,
      url: siteConfig.url,
      creator: { '@id': `${siteConfig.url}/#person` },
    })
    expect(profilePage).toMatchObject({
      '@id': `${siteConfig.url}/#profile-page`,
      url: siteConfig.url,
      isPartOf: { '@id': `${siteConfig.url}/#website` },
      mainEntity: { '@id': `${siteConfig.url}/#person` },
    })
  })

  it('keeps CreativeWork entities ordered and synchronized with visible enabled projects', () => {
    const creativeWorks = graphFor().filter(
      (node) => node['@type'] === 'CreativeWork',
    )
    const enabledProjects = portfolioContent.projects.filter(
      (project) => project.enabled,
    )

    expect(creativeWorks).toHaveLength(enabledProjects.length)
    expect(creativeWorks.map((work) => work.name)).toEqual(
      enabledProjects.map((project) => project.name),
    )
    expect(creativeWorks.map((work) => work.description)).toEqual(
      enabledProjects.map((project) => project.summary),
    )
  })

  it('omits disabled projects from both the graph and ProfilePage references', () => {
    const content = structuredClone(portfolioContent)
    content.projects[0].enabled = false
    const graph = graphFor(content)
    const serialized = JSON.stringify(graph)

    expect(serialized).not.toContain(`${siteConfig.url}/#atlasia`)
    expect(serialized).not.toContain('Atlasia')
  })

  it('exposes only approved social profiles and no email address', () => {
    const person = graphFor().find((node) => node['@type'] === 'Person')
    const serialized = JSON.stringify(person)

    expect(person?.sameAs).toEqual([
      'https://www.linkedin.com/in/gabrielamaral22/',
      'https://github.com/Gaabriel22',
    ])
    expect(serialized).not.toContain('mailto:')
    expect(serialized).not.toContain('gmail.com')
  })

  it('escapes markup-like content before embedding JSON-LD in HTML', () => {
    const serialized = serializeJsonLd({ value: '</script><script>alert(1)' })

    expect(serialized).toBe('{"value":"\\u003c/script>\\u003cscript>alert(1)"}')
    expect(serialized).not.toContain('<')
  })
})
