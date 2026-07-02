import { GraduationCap } from "lucide-react"
import { education } from "../data/portfolioData"

export default function Education() {
  return (
    <section id="education" className="py-24 bg-base-soft border-y border-surface-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <span className="section-tag">academic log</span>
        <h2 className="section-heading">Education</h2>

        <div className="mt-8 grid sm:grid-cols-2 gap-6">
          {education.map((edu) => (
            <div key={edu.id} className="panel p-6 flex gap-4">
              <span className="flex items-center justify-center w-11 h-11 rounded-lg bg-signal/10 text-signal shrink-0">
                <GraduationCap className="w-5 h-5" />
              </span>
              <div>
                <h3 className="font-display font-semibold text-ink leading-snug">
                  {edu.degree}
                </h3>
                <p className="text-ink-muted text-sm mt-1">{edu.institution}</p>
                <p className="font-mono text-xs text-signal mt-2">{edu.duration}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
