import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { EngineeringSequence } from '@/components/sections/engineering-sequence'

describe('engineering sequence', () => {
  it('renders the complete ordered sequence without JavaScript', () => {
    const html = renderToStaticMarkup(<EngineeringSequence />)
    document.body.innerHTML = html

    const story = document.querySelector('[data-horizontal-story]')
    const panels = [...document.querySelectorAll('[data-horizontal-panel]')]
    const links = [...document.querySelectorAll<HTMLAnchorElement>('a')]

    expect(story).not.toHaveAttribute('data-horizontal-state')
    expect(panels).toHaveLength(4)
    expect(
      panels.map((panel) => panel.querySelector('h3')?.textContent),
    ).toEqual([
      '250 países antes da interface.',
      'Dependências que falham no teste.',
      'Três navegadores, uma entrega.',
      'Contratos visíveis entre serviços.',
    ])
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '#atlasia',
      '#nestjs-hexagonal-boilerplate',
      '#projetos',
      '#contato',
    ])
  })
})
