export function SkipLink() {
  return (
    <a
      className="border-accent bg-surface-raised text-foreground fixed top-3 left-[var(--space-page)] z-40 -translate-y-[180%] rounded-[var(--radius-control)] border px-4 py-3 font-mono text-sm transition-transform duration-150 ease-out focus:translate-y-0"
      href="#conteudo-principal"
    >
      Ir para o conteúdo principal
    </a>
  )
}
