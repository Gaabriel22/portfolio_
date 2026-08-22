import type { Profile } from './types'

export const profile = {
  name: 'Gabriel Amaral',
  role: 'Desenvolvedor Full Stack',
  location: 'São Paulo, SP, Brasil',
  language: 'pt-BR',
  proposition:
    'Desenvolvo aplicações web, APIs e automações que conectam interface, dados e operação.',
  summary: [
    'Construo aplicações web, APIs, automações, integrações de sistemas e produtos com recursos de inteligência artificial.',
    'Atuo do entendimento do problema e da arquitetura ao frontend, backend, integrações e qualidade da entrega.',
    'Uso contratos tipados, testes automatizados e observabilidade para tornar implementação, operação e evolução verificáveis.',
  ],
  workIntent: 'Conhecer meu trabalho',
  contactIntent: 'Conversar sobre um projeto',
  links: [
    {
      id: 'email',
      kind: 'email',
      label: 'Enviar e-mail para Gabriel Amaral',
      href: 'mailto:gabrielvieira2205@gmail.com',
      openInNewTab: false,
    },
    {
      id: 'linkedin',
      kind: 'linkedin',
      label: 'Ver perfil de Gabriel Amaral no LinkedIn',
      href: 'https://www.linkedin.com/in/gabrielamaral22/',
      openInNewTab: true,
    },
    {
      id: 'github',
      kind: 'github',
      label: 'Ver projetos de Gabriel Amaral no GitHub',
      href: 'https://github.com/Gaabriel22',
      openInNewTab: true,
    },
  ],
} satisfies Profile
