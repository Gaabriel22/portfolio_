import { describe, expect, it } from 'vitest'

import { contrastRatio } from '@/lib/validation/contrast'

const textPairs = [
  ['primary on canvas', '#f3f5f7', '#090b0f'],
  ['muted on canvas', '#b7c0ce', '#090b0f'],
  ['accent on canvas', '#70a0ff', '#090b0f'],
  ['primary on surface', '#f3f5f7', '#0f131a'],
  ['muted on surface', '#b7c0ce', '#0f131a'],
  ['accent on surface', '#70a0ff', '#0f131a'],
  ['primary on solid accent', '#f3f5f7', '#1f5fe0'],
] as const

describe('visual token contrast', () => {
  it.each(textPairs)(
    '%s meets WCAG AA text contrast',
    (_, foreground, background) => {
      expect(contrastRatio(foreground, background)).toBeGreaterThanOrEqual(4.5)
    },
  )

  it('keeps the focus indicator distinguishable from the canvas', () => {
    expect(contrastRatio('#70a0ff', '#090b0f')).toBeGreaterThanOrEqual(3)
  })

  it('rejects malformed color input', () => {
    expect(() => contrastRatio('blue', '#090b0f')).toThrow('Invalid hex color')
  })
})
