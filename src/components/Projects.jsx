import { Github, ArrowUpRight } from "lucide-react"
import { projects } from "../data/portfolioData"

// Single project card: title, description, tech-stack tags, and a
// GitHub link button.
function ProjectCard({ project }) {
  return (
    <div className="panel p-6 flex flex-col h-full">
      <div className="flex items-start justify-between gap-4 mb-3">
        <h3 className="font-display font-semibold text-ink text-lg leading-snug">
          {project.title}
        </h3>
        <ArrowUpRight className="w-5 h-5 text-ink-faint shrink-0" />
      </div>

      <p className="text-ink-muted text-sm leading-relaxed flex-1">{project.description}</p>

      <div className="flex flex-wrap gap-2 mt-5 mb-6">
        {project.tech.map((t) => (
          <span
            key={t}
            className="font-mono text-[11px] px-2 py-1 rounded bg-signal/10 text-signal"
          >
            {t}
          </span>
        ))}
      </div>

      <a
        href={project.githubUrl}
        target="_blank"
        rel="noreferrer"
        className="btn-secondary !py-2 !px-4 text-sm self-start"
      >
        <Github className="w-4 h-4" />
        View on GitHub
      </a>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-base-soft border-y border-surface-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <span className="section-tag">build log</span>
        <h2 className="section-heading">Projects</h2>
        <p className="text-ink-muted max-w-2xl mb-12">
          A selection of projects spanning cloud architecture, server deployment, and application development.
        </p>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
