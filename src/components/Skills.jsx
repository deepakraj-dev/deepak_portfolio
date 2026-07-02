import {
  Cloud,
  LayoutTemplate,
  Network,
  Server,
  Terminal,
} from "lucide-react"
import { skillGroups } from "../data/portfolioData"

// Maps icon name strings (from data file) to actual lucide-react components.
const ICON_MAP = {
  LayoutTemplate,
  Server,
  Cloud,
  Network,
  Terminal,
}

// Renders one skill-group card: an icon, group title, and a list of
// skill "chips" styled like network/config tags.
function SkillCard({ group }) {
  const Icon = ICON_MAP[group.icon] || Server

  return (
    <div className="panel p-6 flex flex-col">
      <div className="flex items-center gap-3 mb-5">
        <span className="flex items-center justify-center w-11 h-11 rounded-lg bg-signal/10 text-signal">
          <Icon className="w-5 h-5" />
        </span>
        <h3 className="font-display font-semibold text-ink text-lg">{group.title}</h3>
      </div>

      <div className="flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <span
            key={skill}
            className="font-mono text-xs px-2.5 py-1.5 rounded-md bg-base border border-surface-border text-ink-muted hover:border-signal hover:text-signal transition-colors duration-200"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-base">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <span className="section-tag">capabilities</span>
        <h2 className="section-heading">Skills</h2>
        <p className="text-ink-muted max-w-2xl mb-12">
          A snapshot of the technologies, cloud services, and networking concepts I work with.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group) => (
            <SkillCard key={group.id} group={group} />
          ))}
        </div>
      </div>
    </section>
  )
}
