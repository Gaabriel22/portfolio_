import type {
  PortfolioContent,
  Project,
  TrustedExternalLink,
} from '@/content/types'

const allowedHttpsHosts = new Set([
  'atlasia-world.vercel.app',
  'github.com',
  'linkedin.com',
  'www.linkedin.com',
])

function assert(condition: unknown, message: string): asserts condition {
  if (!condition) throw new Error(`Invalid portfolio content: ${message}`)
}

function assertUniqueIds(items: readonly { id: string }[], collection: string) {
  const ids = new Set<string>()

  for (const item of items) {
    assert(item.id.trim().length > 0, `${collection} contains an empty id`)
    assert(
      !ids.has(item.id),
      `${collection} contains duplicate id "${item.id}"`,
    )
    ids.add(item.id)
  }
}

function assertRequiredText(value: string, field: string) {
  assert(value.trim().length > 0, `${field} is required`)
}

function validateTrustedLink(link: TrustedExternalLink) {
  let url: URL

  try {
    url = new URL(link.href)
  } catch {
    throw new Error(
      `Invalid portfolio content: link "${link.id}" has an invalid URL`,
    )
  }

  assertRequiredText(link.label, `link "${link.id}" label`)
  assert(
    url.protocol === 'https:' || url.protocol === 'mailto:',
    `link "${link.id}" uses disallowed protocol "${url.protocol}"`,
  )

  if (url.protocol === 'https:') {
    assert(
      allowedHttpsHosts.has(url.hostname),
      `link "${link.id}" uses untrusted host "${url.hostname}"`,
    )
  }

  if (url.protocol === 'mailto:') {
    assert(
      link.kind === 'email',
      `mailto link "${link.id}" must use email kind`,
    )
    assert(!link.openInNewTab, `mailto link "${link.id}" cannot open a new tab`)
  }
}

function validateProjects(projects: readonly Project[]) {
  assertUniqueIds(projects, 'projects')
  assertUniqueIds(
    projects.flatMap((project) => project.evidence),
    'project evidence',
  )
  assertUniqueIds(
    projects.flatMap((project) => project.links),
    'project links',
  )

  const enabledOrders = new Set<number>()

  for (const project of projects) {
    assertRequiredText(project.name, `project "${project.id}" name`)
    assertRequiredText(project.summary, `project "${project.id}" summary`)

    if (project.enabled) {
      assert(
        !enabledOrders.has(project.order),
        `enabled projects contain duplicate order "${project.order}"`,
      )
      enabledOrders.add(project.order)
    }

    if (project.type === 'fictional-concept') {
      assertRequiredText(
        project.fictionDisclosure ?? '',
        `fictional project "${project.id}" disclosure`,
      )
    } else {
      assert(
        project.fictionDisclosure === undefined,
        `non-fictional project "${project.id}" cannot include a fiction disclosure`,
      )
    }

    project.links.forEach(validateTrustedLink)
  }
}

export function validatePortfolioContent(
  content: PortfolioContent,
): PortfolioContent {
  assertRequiredText(content.profile.name, 'profile name')
  assertRequiredText(content.profile.role, 'profile role')
  assertRequiredText(content.profile.location, 'profile location')
  assertUniqueIds(content.profile.links, 'profile links')
  assertUniqueIds(content.experience, 'experience')
  assertUniqueIds(content.education, 'education')
  assertUniqueIds(content.technologyCategories, 'technology categories')
  assertUniqueIds(content.technologies, 'technologies')
  assertUniqueIds(content.technologyRelationships, 'technology relationships')

  content.profile.links.forEach(validateTrustedLink)
  validateProjects(content.projects)

  const categoryIds = new Set(content.technologyCategories.map(({ id }) => id))
  const technologyIds = new Set(content.technologies.map(({ id }) => id))
  const relationshipPairs = new Set<string>()

  for (const technology of content.technologies) {
    assert(
      categoryIds.has(technology.categoryId),
      `technology "${technology.id}" references missing category "${technology.categoryId}"`,
    )
  }

  for (const relationship of content.technologyRelationships) {
    assert(
      technologyIds.has(relationship.sourceId),
      `relationship "${relationship.id}" has missing source "${relationship.sourceId}"`,
    )
    assert(
      technologyIds.has(relationship.targetId),
      `relationship "${relationship.id}" has missing target "${relationship.targetId}"`,
    )
    assert(
      relationship.sourceId !== relationship.targetId,
      `relationship "${relationship.id}" cannot connect a technology to itself`,
    )

    const pair = [relationship.sourceId, relationship.targetId]
      .toSorted()
      .join(':')
    assert(
      !relationshipPairs.has(pair),
      `duplicate relationship pair "${pair}"`,
    )
    relationshipPairs.add(pair)
  }

  return content
}
