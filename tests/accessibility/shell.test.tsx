import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import Home from '@/app/page'

describe('semantic portfolio shell', () => {
  it('provides the expected landmarks and one primary heading', () => {
    render(<Home />)

    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(
      screen.getByRole('navigation', { name: 'Navegação principal' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })

  it('keeps a logical heading sequence and a direct skip destination', () => {
    render(<Home />)

    const headings = screen.getAllByRole('heading')
    expect(headings.map((heading) => Number(heading.tagName.slice(1)))).toEqual(
      [1, 2, 2, 3, 3, 3, 2, 3, 3, 3],
    )
    expect(
      screen.getByRole('link', { name: 'Ir para o conteúdo principal' }),
    ).toHaveAttribute('href', '#conteudo-principal')
  })
})
