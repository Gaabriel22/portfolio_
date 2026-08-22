import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ContactSection } from '@/components/sections/contact-section'

describe('portfolio contact section', () => {
  it('exposes direct trusted contact paths without a form', () => {
    const { container } = render(<ContactSection />)

    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Precisa de uma aplicação, integração ou automação?',
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', {
        name: /E-mail gabrielvieira2205@gmail\.com/i,
      }),
    ).toHaveAttribute('href', 'mailto:gabrielvieira2205@gmail.com')
    expect(container.querySelector('form')).not.toBeInTheDocument()
  })

  it('keeps public profiles descriptive and isolated from the opener', () => {
    render(<ContactSection />)

    const linkedin = screen.getByRole('link', {
      name: 'Ver perfil de Gabriel Amaral no LinkedIn',
    })
    const github = screen.getByRole('link', {
      name: 'Ver projetos de Gabriel Amaral no GitHub',
    })

    expect(linkedin).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/gabrielamaral22/',
    )
    expect(github).toHaveAttribute('href', 'https://github.com/Gaabriel22')

    for (const link of [linkedin, github]) {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }
  })
})
