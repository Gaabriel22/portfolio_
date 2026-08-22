import { writeFile } from 'node:fs/promises'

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

const icons = {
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

const symbols = Object.entries(icons)
  .map(
    ([slug, icon]) =>
      `  <symbol id="technology-icon-${slug}" viewBox="0 0 24 24"><path d="${icon.path}" fill="currentColor" /></symbol>`,
  )
  .join('\n')

const sprite = `<svg xmlns="http://www.w3.org/2000/svg">\n${symbols}\n</svg>\n`

await writeFile(
  new URL('../public/technology-icons.svg', import.meta.url),
  sprite,
)
