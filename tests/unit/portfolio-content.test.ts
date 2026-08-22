import { describe, expect, it } from 'vitest'

import { portfolioContent } from '@/content'
import { getEnabledProjects } from '@/content/projects'
import type { PortfolioContent } from '@/content/types'
import { validatePortfolioContent } from '@/lib/validation/portfolio-content'

function cloneContent(): PortfolioContent {
  return structuredClone(portfolioContent)
}

describe('portfolio content validation', () => {
  it('accepts the approved content model', () => {
    expect(validatePortfolioContent(cloneContent())).toEqual(portfolioContent)
  })

  it('rejects duplicate ids', () => {
    const content = cloneContent()
    const duplicate = { ...content.technologies[0] }
    content.technologies = [...content.technologies, duplicate]

    expect(() => validatePortfolioContent(content)).toThrow(
      /duplicate id "typescript"/,
    )
  })

  it('rejects dangling graph relationships', () => {
    const content = cloneContent()
    content.technologyRelationships = [
      ...content.technologyRelationships,
      {
        id: 'dangling-edge',
        sourceId: 'typescript',
        targetId: 'missing-node',
        label: 'Invalid edge',
      },
    ]

    expect(() => validatePortfolioContent(content)).toThrow(
      /missing target "missing-node"/,
    )
  })

  it('rejects unsafe URLs', () => {
    const content = cloneContent()
    content.profile.links = [
      ...content.profile.links,
      {
        id: 'unsafe-link',
        kind: 'demo',
        label: 'Unsafe link',
        href: 'javascript:alert(1)',
        openInNewTab: false,
      },
    ]

    expect(() => validatePortfolioContent(content)).toThrow(/is not trusted/)
  })

  it('rejects an HTTPS URL on an unapproved host', () => {
    const content = cloneContent()
    content.profile.links = [
      ...content.profile.links,
      {
        id: 'untrusted-link',
        kind: 'demo',
        label: 'Untrusted link',
        href: 'https://example.com/',
        openInNewTab: true,
      },
    ]

    expect(() => validatePortfolioContent(content)).toThrow(/is not trusted/)
  })

  it('removes disabled projects without empty positions', () => {
    const projects = cloneContent().projects.map((project) =>
      project.id === 'faro-energia' ? { ...project, enabled: false } : project,
    )

    expect(getEnabledProjects(projects).map(({ id }) => id)).toEqual([
      'atlasia',
      'nestjs-hexagonal-boilerplate',
    ])
  })
})
