import type { Education, Experience } from './types'

export const experience = [
  {
    id: 'inac-sistemas',
    organization: 'INAC Sistemas',
    role: 'Desenvolvedor Full Stack',
    contract: 'PJ',
    start: '2025-10',
    end: 'presente',
    summary:
      'Atuação full stack em produtos SaaS para gestão de eventos, automação e comunicação digital.',
    capabilities: [
      'Integrações com APIs, bancos de dados e serviços externos',
      'Credenciamento e check-in por QR Code, reconhecimento facial e operação offline',
      'Plataforma white-label com editor visual drag-and-drop',
      'Campanhas de WhatsApp Business integradas à API da Meta',
      'Recursos de inteligência artificial e evolução de arquitetura',
    ],
    confidentialityNote:
      'Experiência descrita sem expor interfaces, URLs, código, clientes ou métricas privadas.',
  },
  {
    id: 'supermercado-castanha',
    organization: 'Supermercado Castanha',
    role: 'Auxiliar de TI',
    start: '2024-09',
    end: '2025-03',
    summary:
      'Desenvolvimento de ferramentas internas para automação de processos e suporte técnico.',
    capabilities: [
      'Aplicação desktop integrada à OpenAI e ao Bluesoft para gerar descrições de produtos',
      'Automação de consultas na SEFAZ com planilhas e certificado digital',
      'Cadastro inteligente integrado a Make, Google Sheets e ERP Bluesoft',
      'Suporte técnico e melhoria contínua de processos internos',
    ],
    confidentialityNote:
      'Automações internas descritas factualmente, sem apresentá-las como cases públicos.',
  },
] satisfies readonly Experience[]

export const education = [
  {
    id: 'unip-ads',
    institution: 'Universidade Paulista — UNIP',
    credential: 'Análise e Desenvolvimento de Sistemas',
    completion: '2023',
    kind: 'degree',
  },
  {
    id: 'onebitcode-full-stack',
    institution: 'OneBitCode',
    credential: 'Desenvolvedor Full Stack JavaScript',
    kind: 'course',
  },
  {
    id: 'onebitcode-ai',
    institution: 'OneBitCode',
    credential: 'IA para Desenvolvedores',
    kind: 'course',
  },
] satisfies readonly Education[]
