import type { Project } from '@/content'
import { portfolioContent } from '@/content'
import { getEnabledProjects } from '@/content/projects'
import { SelectedProject } from '@/components/projects/selected-project'

type SelectedWorkSectionProps = {
  projects?: readonly Project[]
}

export function SelectedWorkSection({
  projects = portfolioContent.projects,
}: SelectedWorkSectionProps) {
  const enabledProjects = getEnabledProjects(projects)

  return (
    <section
      className="mx-auto w-full max-w-(--content-max) px-(--space-page) py-(--space-section) [contain-intrinsic-size:auto_495rem] [content-visibility:auto] lg:[contain-intrinsic-size:auto_380rem]"
      id="projetos"
      aria-labelledby="selected-work-title"
    >
      <div className="mb-[clamp(5rem,12vw,10rem)]" data-reveal="heading">
        <p className="text-accent mb-5 font-mono text-xs tracking-[0.08em] uppercase">
          Trabalho selecionado / 0{enabledProjects.length}
        </p>
        <h2
          className="m-0 max-w-[11ch] text-[clamp(2.75rem,7vw,7rem)] leading-[0.9] font-medium tracking-[-0.07em]"
          id="selected-work-title"
        >
          Projetos com decisões verificáveis.
        </h2>
      </div>

      <div data-selected-work-list>
        {enabledProjects.map((project, index) => (
          <SelectedProject index={index} project={project} key={project.id} />
        ))}
      </div>
    </section>
  )
}
