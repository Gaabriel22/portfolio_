import type {
  TechnologyCategory,
  TechnologyNode,
  TechnologyRelationship,
} from './types'

export const technologyCategories = [
  {
    id: 'full-stack',
    label: 'Núcleo full stack',
    description:
      'TypeScript, React, Next.js, Node.js, NestJS, Tailwind CSS e PostgreSQL no fluxo principal.',
    order: 1,
  },
  {
    id: 'data-contracts',
    label: 'Dados, contratos e serviços',
    description:
      'Prisma, bancos e OpenAPI na modelagem e integração entre serviços.',
    order: 2,
  },
  {
    id: 'engineering-delivery',
    label: 'Engenharia e entrega',
    description:
      'Git, Docker, Vite, Vitest e Electron para versionar, reproduzir, verificar e distribuir.',
    order: 3,
  },
  {
    id: 'complementary',
    label: 'Experiência complementar',
    description: 'Vue.js, Nuxt, Angular, Python e Go fora do núcleo principal.',
    order: 4,
  },
  {
    id: 'web-foundations',
    label: 'Fundamentos da web',
    description:
      'Base de linguagem, estrutura e apresentação da plataforma web.',
    order: 5,
  },
] satisfies readonly TechnologyCategory[]

export const technologies = [
  {
    id: 'typescript',
    label: 'TypeScript',
    categoryId: 'full-stack',
    icon: 'typescript',
    description:
      'Contratos seguros compartilhados entre frontend, backend e tooling.',
  },
  {
    id: 'react',
    label: 'React',
    categoryId: 'full-stack',
    icon: 'react',
    description: 'Interfaces compostas por componentes e estado previsível.',
  },
  {
    id: 'nextjs',
    label: 'Next.js',
    categoryId: 'full-stack',
    icon: 'nextdotjs',
    description: 'Aplicações web server-first, rotas e entrega otimizada.',
  },
  {
    id: 'nodejs',
    label: 'Node.js',
    categoryId: 'full-stack',
    icon: 'nodedotjs',
    description: 'Runtime para serviços, automações e ferramentas.',
  },
  {
    id: 'nestjs',
    label: 'NestJS',
    categoryId: 'full-stack',
    icon: 'nestjs',
    description: 'Backends modulares com contratos e limites explícitos.',
  },
  {
    id: 'tailwindcss',
    label: 'Tailwind CSS',
    categoryId: 'full-stack',
    icon: 'tailwindcss',
    description: 'Sistemas visuais responsivos com tokens consistentes.',
  },
  {
    id: 'postgresql',
    label: 'PostgreSQL',
    categoryId: 'full-stack',
    icon: 'postgresql',
    description: 'Persistência relacional para produtos e serviços.',
  },
  {
    id: 'prisma',
    label: 'Prisma',
    categoryId: 'data-contracts',
    icon: 'prisma',
    description: 'Modelagem e acesso tipado a dados.',
  },
  {
    id: 'mysql',
    label: 'MySQL',
    categoryId: 'data-contracts',
    icon: 'mysql',
    description:
      'Persistência relacional em integrações e sistemas existentes.',
  },
  {
    id: 'mongodb',
    label: 'MongoDB',
    categoryId: 'data-contracts',
    icon: 'mongodb',
    description: 'Documentos para modelos de dados flexíveis.',
  },
  {
    id: 'supabase',
    label: 'Supabase',
    categoryId: 'data-contracts',
    icon: 'supabase',
    description: 'Serviços de dados e infraestrutura gerenciada.',
  },
  {
    id: 'openapi',
    label: 'OpenAPI',
    categoryId: 'data-contracts',
    icon: 'openapiinitiative',
    description: 'Contratos verificáveis para integrações HTTP.',
  },
  {
    id: 'git',
    label: 'Git',
    categoryId: 'engineering-delivery',
    icon: 'git',
    description: 'Histórico, colaboração e checkpoints reversíveis.',
  },
  {
    id: 'docker',
    label: 'Docker',
    categoryId: 'engineering-delivery',
    icon: 'docker',
    description: 'Ambientes reproduzíveis para desenvolvimento e entrega.',
  },
  {
    id: 'vite',
    label: 'Vite',
    categoryId: 'engineering-delivery',
    icon: 'vite',
    description: 'Tooling rápido para aplicações e bibliotecas web.',
  },
  {
    id: 'vitest',
    label: 'Vitest',
    categoryId: 'engineering-delivery',
    icon: 'vitest',
    description: 'Testes rápidos integrados ao ecossistema Vite.',
  },
  {
    id: 'electron',
    label: 'Electron',
    categoryId: 'engineering-delivery',
    icon: 'electron',
    description: 'Aplicações desktop usando tecnologias web.',
  },
  {
    id: 'vuejs',
    label: 'Vue.js',
    categoryId: 'complementary',
    icon: 'vuedotjs',
    description: 'Interfaces reativas no ecossistema Vue.',
  },
  {
    id: 'nuxt',
    label: 'Nuxt',
    categoryId: 'complementary',
    icon: 'nuxt',
    description: 'Aplicações Vue com renderização server-first.',
  },
  {
    id: 'angular',
    label: 'Angular',
    categoryId: 'complementary',
    icon: 'angular',
    description: 'Aplicações estruturadas no ecossistema Angular.',
  },
  {
    id: 'python',
    label: 'Python',
    categoryId: 'complementary',
    icon: 'python',
    description: 'Automações, scripts e integração de serviços.',
  },
  {
    id: 'go',
    label: 'Go',
    categoryId: 'complementary',
    icon: 'go',
    description: 'Serviços e experimentação com concorrência simples.',
  },
  {
    id: 'html',
    label: 'HTML',
    categoryId: 'web-foundations',
    icon: 'html5',
    description: 'Estrutura semântica e conteúdo acessível.',
  },
  {
    id: 'css',
    label: 'CSS',
    categoryId: 'web-foundations',
    icon: 'css',
    description: 'Layout responsivo, preferências e expressão visual.',
  },
  {
    id: 'javascript',
    label: 'JavaScript',
    categoryId: 'web-foundations',
    icon: 'javascript',
    description: 'Comportamento progressivo na plataforma web.',
  },
] satisfies readonly TechnologyNode[]

export const technologyRelationships = [
  {
    id: 'typescript-react',
    sourceId: 'typescript',
    targetId: 'react',
    label: 'Contratos para componentes e estados de interface',
  },
  {
    id: 'react-nextjs',
    sourceId: 'react',
    targetId: 'nextjs',
    label: 'Componentes executados dentro da arquitetura Next.js',
  },
  {
    id: 'nextjs-nodejs',
    sourceId: 'nextjs',
    targetId: 'nodejs',
    label: 'Renderização e serviços no runtime Node.js',
  },
  {
    id: 'nodejs-nestjs',
    sourceId: 'nodejs',
    targetId: 'nestjs',
    label: 'Runtime que sustenta serviços NestJS',
  },
  {
    id: 'nestjs-openapi',
    sourceId: 'nestjs',
    targetId: 'openapi',
    label: 'APIs documentadas por contratos verificáveis',
  },
  {
    id: 'nestjs-prisma',
    sourceId: 'nestjs',
    targetId: 'prisma',
    label: 'Serviços conectados a acesso tipado a dados',
  },
  {
    id: 'prisma-postgresql',
    sourceId: 'prisma',
    targetId: 'postgresql',
    label: 'Modelos Prisma persistidos em PostgreSQL',
  },
  {
    id: 'nextjs-tailwindcss',
    sourceId: 'nextjs',
    targetId: 'tailwindcss',
    label: 'Aplicação do sistema visual à interface',
  },
  {
    id: 'typescript-vitest',
    sourceId: 'typescript',
    targetId: 'vitest',
    label: 'Regras e contratos cobertos por testes rápidos',
  },
  {
    id: 'vite-vitest',
    sourceId: 'vite',
    targetId: 'vitest',
    label: 'Tooling compartilhado entre desenvolvimento e testes',
  },
  {
    id: 'docker-postgresql',
    sourceId: 'docker',
    targetId: 'postgresql',
    label: 'Banco reproduzível em ambiente isolado',
  },
  {
    id: 'html-css',
    sourceId: 'html',
    targetId: 'css',
    label: 'Estrutura semântica apresentada por layout responsivo',
  },
  {
    id: 'css-javascript',
    sourceId: 'css',
    targetId: 'javascript',
    label: 'Apresentação com comportamento progressivo',
  },
  {
    id: 'vuejs-nuxt',
    sourceId: 'vuejs',
    targetId: 'nuxt',
    label: 'Componentes Vue organizados pela camada Nuxt',
  },
] satisfies readonly TechnologyRelationship[]
