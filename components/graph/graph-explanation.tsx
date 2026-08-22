export function GraphExplanation() {
  return (
    <div
      className="border-border bg-surface mt-5 grid min-h-60 grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] gap-8 border p-6 max-xl:grid-cols-1"
      data-graph-explanation
    >
      <div>
        <p className="text-accent m-0 font-mono text-xs tracking-[0.08em] uppercase">
          Leitura da conexão
        </p>
        <h3
          className="mt-3 mb-0 text-2xl font-medium"
          data-graph-explanation-title
        >
          Selecione uma tecnologia
        </h3>
        <p
          className="text-muted mt-3 mb-0 max-w-[52ch] leading-7"
          data-graph-explanation-description
        >
          Passe o cursor ou use Tab para pré-visualizar. Ative um nó para manter
          suas relações selecionadas.
        </p>
        <button
          className="border-border text-foreground hover:border-accent mt-5 min-h-11 border bg-transparent px-4 font-mono text-xs tracking-[0.06em] uppercase transition-colors"
          data-graph-clear
          hidden
          type="button"
        >
          Limpar seleção
        </button>
      </div>

      <div>
        <p className="text-muted m-0 font-mono text-xs tracking-[0.08em] uppercase">
          Relações diretas
        </p>
        <ul
          className="mt-3 hidden list-none gap-3 p-0"
          data-graph-explanation-relationships
        />
        <p
          className="text-muted mt-3 mb-0 leading-7"
          data-graph-explanation-empty
        >
          Selecione uma tecnologia para ver suas integrações diretas.
        </p>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        <span data-graph-announcement />
      </p>
    </div>
  )
}
