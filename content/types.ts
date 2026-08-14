export type ExternalLinkKind =
  'email' | 'github' | 'linkedin' | 'repository' | 'demo'

export type TrustedExternalLink = {
  id: string
  kind: ExternalLinkKind
  label: string
  href: string
  openInNewTab: boolean
}

export type Profile = {
  name: string
  role: string
  location: string
  language: 'pt-BR'
  proposition: string
  summary: readonly string[]
  workIntent: string
  contactIntent: string
  links: readonly TrustedExternalLink[]
}

export type Experience = {
  id: string
  organization: string
  role: string
  contract?: string
  start: string
  end: string | 'presente'
  summary: string
  capabilities: readonly string[]
  confidentialityNote?: string
}

export type Education = {
  id: string
  institution: string
  credential: string
  completion?: string
  kind: 'degree' | 'course'
}

export type TechnologyCategoryId =
  | 'full-stack'
  | 'data-contracts'
  | 'engineering-delivery'
  | 'complementary'
  | 'web-foundations'

export type TechnologyCategory = {
  id: TechnologyCategoryId
  label: string
  description: string
  order: number
}

export type TechnologyNode = {
  id: string
  label: string
  categoryId: TechnologyCategoryId
  icon: string
  description: string
}

export type TechnologyRelationship = {
  id: string
  sourceId: string
  targetId: string
  label: string
}

export type ProjectEvidence = {
  id: string
  label: string
  value: string
  context: string
}

export type Project = {
  id: string
  name: string
  enabled: boolean
  order: number
  type: 'product' | 'backend-foundation' | 'fictional-concept'
  summary: string
  problem: string
  role: string
  architecture: string
  decision: string
  technologies: readonly string[]
  evidence: readonly ProjectEvidence[]
  links: readonly TrustedExternalLink[]
  fictionDisclosure?: string
}

export type PortfolioContent = {
  profile: Profile
  experience: readonly Experience[]
  education: readonly Education[]
  technologyCategories: readonly TechnologyCategory[]
  technologies: readonly TechnologyNode[]
  technologyRelationships: readonly TechnologyRelationship[]
  projects: readonly Project[]
}
