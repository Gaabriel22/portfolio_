import type { Project } from './types'

export const projects = [
  {
    id: 'atlasia',
    name: 'Atlasia',
    enabled: true,
    order: 1,
    type: 'product',
    summary:
      'Atlas digital bilíngue com busca, filtros regionais, rotas localizadas e perfis de 250 países.',
    problem:
      'Transformar um catálogo geográfico amplo em navegação rápida, clara e indexável em dois idiomas.',
    role: 'Concepção, identidade visual e desenvolvimento de ponta a ponta.',
    architecture:
      'Next.js server-first, organização feature-first e dados versionados localmente.',
    decision:
      'Remover dependência de API externa durante a navegação para ganhar previsibilidade, velocidade e resiliência.',
    technologies: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS 4',
      'next-intl',
      'Zod',
      'Vitest',
      'Playwright',
      'axe-core',
    ],
    evidence: [
      {
        id: 'atlasia-lighthouse-catalog',
        label: 'Lighthouse do catálogo',
        value: '98 / 100 / 100 / 100',
        context: 'Performance, Accessibility, Best Practices e SEO.',
      },
      {
        id: 'atlasia-lighthouse-profile',
        label: 'Lighthouse do perfil',
        value: '99 / 100 / 100 / 100',
        context: 'Performance, Accessibility, Best Practices e SEO; CLS zero.',
      },
    ],
    links: [
      {
        id: 'atlasia-repository',
        kind: 'repository',
        label: 'Ver repositório do Atlasia no GitHub',
        href: 'https://github.com/Gaabriel22/atlasia',
        openInNewTab: true,
      },
      {
        id: 'atlasia-demo',
        kind: 'demo',
        label: 'Abrir demonstração pública do Atlasia',
        href: 'https://atlasia-world.vercel.app/',
        openInNewTab: true,
      },
    ],
  },
  {
    id: 'nestjs-hexagonal-boilerplate',
    name: 'NestJS Hexagonal Boilerplate',
    enabled: true,
    order: 2,
    type: 'backend-foundation',
    summary:
      'Baseline de backend orientado à produção em monólito modular com limites arquiteturais executáveis.',
    problem:
      'Criar uma fundação reutilizável para APIs que trate segurança, isolamento e operação como requisitos iniciais.',
    role: 'Arquitetura, implementação e desenho dos gates de qualidade.',
    architecture:
      'Arquitetura Hexagonal com DDD estático proporcional, NestJS, Fastify, Prisma e PostgreSQL.',
    decision:
      'Transformar regras de dependência e fronteiras arquiteturais em testes, evitando documentação sem enforcement.',
    technologies: [
      'Node.js 24',
      'TypeScript',
      'NestJS 11',
      'Fastify',
      'Prisma 7',
      'PostgreSQL 18',
      'Zod',
      'Jest',
      'Pino',
      'Prometheus',
      'Docker',
    ],
    evidence: [
      {
        id: 'boilerplate-security',
        label: 'Segurança aplicada',
        value: 'Argon2id + JWT + rotação',
        context:
          'Sessões renováveis, refresh tokens rotativos e isolamento multi-tenant.',
      },
      {
        id: 'boilerplate-quality',
        label: 'Qualidade executável',
        value: '4 camadas de teste',
        context: 'Unidade, arquitetura, integração e E2E em suítes separadas.',
      },
    ],
    links: [
      {
        id: 'boilerplate-repository',
        kind: 'repository',
        label: 'Ver repositório do NestJS Hexagonal Boilerplate no GitHub',
        href: 'https://github.com/Gaabriel22/nestjs-hexagonal-boilerplate',
        openInNewTab: true,
      },
    ],
  },
  {
    id: 'faro-energia',
    name: 'Faro Energia',
    enabled: true,
    order: 3,
    type: 'fictional-concept',
    summary:
      'Landing page responsiva de energia solar com narrativa de conversão e simulador demonstrativo.',
    problem:
      'Demonstrar uma experiência comercial completa sem depender de um cliente ou produto real.',
    role: 'Estratégia, conteúdo, design e desenvolvimento de ponta a ponta.',
    architecture:
      'Next.js server-first com progressive enhancement, assets responsivos, CSP e headers de segurança.',
    decision:
      'Manter formulário sem persistência e separar métricas técnicas de qualquer alegação comercial.',
    technologies: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS 4',
      'shadcn/ui',
      'Zod',
      'Vitest',
      'Playwright',
      'axe-core',
      'Lighthouse CI',
    ],
    evidence: [
      {
        id: 'faro-lighthouse',
        label: 'Lighthouse',
        value: '97 / 100 / 100 / 100',
        context: 'Performance, Accessibility, Best Practices e SEO.',
      },
      {
        id: 'faro-web-vitals',
        label: 'Métricas de laboratório',
        value: 'LCP 1,44s · TBT 183ms · CLS 0,013',
        context:
          'Medições técnicas do projeto; zero violações automatizadas no axe-core.',
      },
    ],
    links: [
      {
        id: 'faro-repository',
        kind: 'repository',
        label: 'Ver repositório da Faro Energia no GitHub',
        href: 'https://github.com/Gaabriel22/faro-energia-landing',
        openInNewTab: true,
      },
    ],
    fictionDisclosure:
      'Projeto fictício de portfólio. Marca, empresa, números comerciais, projetos, pessoas, depoimentos e imagens são demonstrativos.',
  },
] satisfies readonly Project[]

export function getEnabledProjects(source: readonly Project[] = projects) {
  return source
    .filter((project) => project.enabled)
    .toSorted((a, b) => a.order - b.order)
}
