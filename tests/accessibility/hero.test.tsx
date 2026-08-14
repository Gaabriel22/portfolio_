import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Hero } from '@/components/sections/hero'

describe('portfolio hero', () => {
  it('renders the accepted proposition and both primary intents', () => {
    render(<Hero />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'Gabriel Amaral' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        'Transformo problemas complexos em produtos digitais claros, rápidos e confiáveis.',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Conhecer meu trabalho' }),
    ).toHaveAttribute('href', '#projetos')
    expect(
      screen.getByRole('link', { name: 'Conversar sobre um projeto' }),
    ).toHaveAttribute('href', 'mailto:gabrielvieira2205@gmail.com')
  })

  it('keeps the visual system diagram outside the accessibility tree', () => {
    render(<Hero />)

    expect(
      screen.getByText('product.system').closest('[aria-hidden="true"]'),
    ).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })
})
