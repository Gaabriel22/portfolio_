const approvedIcons = new Set([
  'angular',
  'css',
  'docker',
  'electron',
  'git',
  'go',
  'html5',
  'javascript',
  'mongodb',
  'mysql',
  'nestjs',
  'nextdotjs',
  'nodedotjs',
  'nuxt',
  'openapiinitiative',
  'postgresql',
  'prisma',
  'python',
  'react',
  'supabase',
  'tailwindcss',
  'typescript',
  'vite',
  'vitest',
  'vuedotjs',
])

export function TechnologyIcon({ slug }: { slug: string }) {
  if (!approvedIcons.has(slug)) {
    throw new Error(`Missing approved icon for ${slug}`)
  }

  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      focusable="false"
      aria-hidden="true"
    >
      <use href={`/technology-icons.svg#technology-icon-${slug}`} />
    </svg>
  )
}
