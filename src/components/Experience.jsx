import { Briefcase, Clock } from "lucide-react"
import { experience } from "../data/portfolioData"

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-base">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <span className="section-tag">work log</span>
        <h2 className="section-heading">Experience</h2>

        <div className="mt-8 space-y-6">
          {experience.map((job) => (
            <div key={job.id} className="panel p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-11 h-11 rounded-lg bg-signal/10 text-signal shrink-0">
                    <Briefcase className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-display font-semibold text-ink text-lg">{job.role}</h3>
                    <p className="text-signal text-sm">{job.company}</p>
                  </div>
                </div>
                <span className="flex items-center gap-1.5 font-mono text-xs text-ink-faint border border-surface-border rounded-full px-3 py-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {job.duration}
                </span>
              </div>

              <ul className="space-y-2 pl-1">
                {job.points.map((point, i) => (
                  <li key={i} className="flex items-start gap-2 text-ink-muted text-sm">
                    <span className="text-signal mt-1.5">▹</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
