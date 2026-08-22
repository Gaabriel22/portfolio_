export const siteConfig = {
  name: 'Gabriel Amaral',
  title: 'Gabriel Amaral | Desenvolvedor Full Stack',
  description:
    'Portfólio de Gabriel Amaral, desenvolvedor Full Stack que cria aplicações web, APIs, automações, integrações e produtos com inteligência artificial.',
  url: 'https://gabrielamaral.vercel.app',
  locale: 'pt_BR',
  language: 'pt-BR',
} as const

export function absoluteUrl(path = '/') {
  return new URL(path, siteConfig.url).toString()
}
