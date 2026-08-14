import { render } from '@testing-library/react'
import axe from 'axe-core'
import { describe, expect, it } from 'vitest'

describe('axe component integration', () => {
  it('reports no violations for semantic starter content', async () => {
    const { container } = render(
      <main>
        <h1>Portfolio</h1>
        <p>Base de acessibilidade automatizada.</p>
      </main>,
    )

    const results = await axe.run(container, {
      rules: {
        'color-contrast': { enabled: false },
      },
    })

    expect(results.violations).toEqual([])
  })
})
