const navigation = [
  ['Perfil', '#perfil', ''],
  ['Stack', '#stack', 'hidden md:list-item'],
  ['Experiência', '#experiencia', 'hidden md:list-item'],
  ['Projetos', '#projetos', 'hidden min-[352px]:list-item'],
  ['Contato', '#contato', ''],
] as const

export function SiteHeader() {
  return (
    <header className="site-header border-border-subtle max-md:bg-canvas sticky top-0 z-20 flex min-h-18 items-center justify-between border-b bg-[rgb(9_11_15/0.88)] px-(--space-page) backdrop-blur-2xl max-md:backdrop-blur-none">
      <a
        className="border-border text-accent inline-grid min-h-11 min-w-11 place-items-center border font-mono text-[0.8125rem] font-semibold tracking-[0.08em] no-underline"
        href="#perfil"
        aria-label="Gabriel Amaral, início"
      >
        <span aria-hidden="true">GA</span>
      </a>

      <nav aria-label="Navegação principal">
        <ul className="flex list-none items-center gap-[clamp(0.25rem,1.6vw,1.5rem)] p-0">
          {navigation.map(([label, href, visibility]) => (
            <li className={visibility} key={href}>
              <a
                className="text-muted hover:text-foreground inline-flex min-h-11 items-center px-2 font-mono text-[clamp(0.75rem,1vw,0.875rem)] no-underline transition-colors duration-150 ease-out"
                href={href}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
