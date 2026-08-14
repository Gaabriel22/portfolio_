import { education, experience } from './experience'
import { profile } from './profile'
import { projects } from './projects'
import {
  technologies,
  technologyCategories,
  technologyRelationships,
} from './stack'
import type { PortfolioContent } from './types'
import { validatePortfolioContent } from '@/lib/validation/portfolio-content'

export const portfolioContent = validatePortfolioContent({
  profile,
  experience,
  education,
  technologyCategories,
  technologies,
  technologyRelationships,
  projects,
} satisfies PortfolioContent)

export * from './projects'
export type * from './types'
