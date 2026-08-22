import { render } from '@testing-library/react'
import axe from 'axe-core'
import { describe, expect, it } from 'vitest'

import Home from '@/app/page'

describe('axe component integration', () => {
  it('reports no violations for the semantic portfolio shell', async () => {
    const { container } = render(<Home />)

    const results = await axe.run(container, {
      rules: {
        'color-contrast': { enabled: false },
      },
    })

    expect(results.violations).toEqual([])
  }, 15_000)
})
