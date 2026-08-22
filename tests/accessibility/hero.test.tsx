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
        'Desenvolvo aplicações web, APIs e automações que conectam interface, dados e operação.',
      ),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Conhecer meu trabalho' }),
    ).toHaveAttribute('href', '#projetos')
    expect(
      screen.getByRole('link', { name: 'Conversar sobre um projeto' }),
    ).toHaveAttribute('href', '#contato')
  })

  it('keeps the visual system diagram outside the accessibility tree', () => {
    render(<Hero />)

    expect(
      screen.getByText('fullstack.delivery').closest('[aria-hidden="true"]'),
    ).toBeInTheDocument()
    expect(screen.queryByRole('list')).not.toBeInTheDocument()
  })
})
