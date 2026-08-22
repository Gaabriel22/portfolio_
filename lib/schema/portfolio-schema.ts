import type { PortfolioContent, Project } from '@/content'
import { getEnabledProjects } from '@/content/projects'
import { absoluteUrl, siteConfig } from '@/lib/seo/site'

const ids = {
  person: absoluteUrl('/#person'),
  profilePage: absoluteUrl('/#profile-page'),
  website: absoluteUrl('/#website'),
}

function projectId(project: Project) {
  return absoluteUrl(`/#${project.id}`)
}

function buildCreativeWork(project: Project) {
  return {
    '@type': 'CreativeWork',
    '@id': projectId(project),
    url: projectId(project),
    name: project.name,
    description: project.summary,
    creator: { '@id': ids.person },
    isPartOf: { '@id': ids.profilePage },
    keywords: project.technologies,
    sameAs: project.links.map((link) => link.href),
    inLanguage: siteConfig.language,
  }
}

export function buildPortfolioSchema(content: PortfolioContent) {
  const enabledProjects = getEnabledProjects(content.projects)
  const socialProfiles = content.profile.links
    .filter((link) => link.kind === 'github' || link.kind === 'linkedin')
    .map((link) => link.href)

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': ids.person,
        name: content.profile.name,
        url: siteConfig.url,
        jobTitle: content.profile.role,
        description: content.profile.proposition,
        homeLocation: {
          '@type': 'Place',
          name: content.profile.location,
        },
        sameAs: socialProfiles,
        knowsAbout: content.technologies.map((technology) => technology.label),
        mainEntityOfPage: { '@id': ids.profilePage },
      },
      {
        '@type': 'WebSite',
        '@id': ids.website,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: siteConfig.language,
        creator: { '@id': ids.person },
      },
      {
        '@type': 'ProfilePage',
        '@id': ids.profilePage,
        url: siteConfig.url,
        name: siteConfig.title,
        description: siteConfig.description,
        inLanguage: siteConfig.language,
        isPartOf: { '@id': ids.website },
        mainEntity: { '@id': ids.person },
        about: { '@id': ids.person },
        hasPart: enabledProjects.map((project) => ({
          '@id': projectId(project),
        })),
      },
      ...enabledProjects.map(buildCreativeWork),
    ],
  }
}

export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, '\\u003c')
}
