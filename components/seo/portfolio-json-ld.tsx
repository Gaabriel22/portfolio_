import { portfolioContent } from '@/content'
import {
  buildPortfolioSchema,
  serializeJsonLd,
} from '@/lib/schema/portfolio-schema'

export function PortfolioJsonLd() {
  const jsonLd = buildPortfolioSchema(portfolioContent)

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
    />
  )
}
