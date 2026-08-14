import type { SimpleIcon } from 'simple-icons'
import {
  siAngular,
  siCss,
  siDocker,
  siElectron,
  siGit,
  siGo,
  siHtml5,
  siJavascript,
  siMongodb,
  siMysql,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siNuxt,
  siOpenapiinitiative,
  siPostgresql,
  siPrisma,
  siPython,
  siReact,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVite,
  siVitest,
  siVuedotjs,
} from 'simple-icons'

const icons: Record<string, SimpleIcon> = {
  angular: siAngular,
  css: siCss,
  docker: siDocker,
  electron: siElectron,
  git: siGit,
  go: siGo,
  html5: siHtml5,
  javascript: siJavascript,
  mongodb: siMongodb,
  mysql: siMysql,
  nestjs: siNestjs,
  nextdotjs: siNextdotjs,
  nodedotjs: siNodedotjs,
  nuxt: siNuxt,
  openapiinitiative: siOpenapiinitiative,
  postgresql: siPostgresql,
  prisma: siPrisma,
  python: siPython,
  react: siReact,
  supabase: siSupabase,
  tailwindcss: siTailwindcss,
  typescript: siTypescript,
  vite: siVite,
  vitest: siVitest,
  vuedotjs: siVuedotjs,
}

export function TechnologyIcon({ slug }: { slug: string }) {
  const icon = icons[slug]
  if (!icon) throw new Error(`Missing approved icon for ${slug}`)

  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      focusable="false"
      aria-hidden="true"
    >
      <path d={icon.path} fill="currentColor" />
    </svg>
  )
}
