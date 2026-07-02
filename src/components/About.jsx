import { Cloud, Network, ServerCog, TerminalSquare } from "lucide-react"
import { about } from "../data/portfolioData"

const FOCUS_ICONS = [Cloud, ServerCog, Network, TerminalSquare]

// About Me section: intro paragraphs alongside a quick "focus areas" list.
export default function About() {
  return (
    <section id="about" className="py-24 bg-base-soft border-y border-surface-border">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <span className="section-tag">whoami</span>
        <h2 className="section-heading">{about.heading}</h2>

        <div className="grid lg:grid-cols-5 gap-12 mt-8">
          {/* Narrative copy */}
          <div className="lg:col-span-3 space-y-5">
            {about.paragraphs.map((para, i) => (
              <p key={i} className="text-ink-muted leading-relaxed">
                {para}
              </p>
            ))}
          </div>

          {/* Focus areas card */}
          <div className="lg:col-span-2">
            <div className="panel p-6">
              <p className="font-mono text-xs text-ink-faint uppercase tracking-widest mb-4">
                Focus Areas
              </p>
              <ul className="space-y-4">
                {about.focusAreas.map((area, i) => {
                  const Icon = FOCUS_ICONS[i % FOCUS_ICONS.length]
                  return (
                    <li key={area} className="flex items-center gap-3">
                      <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-signal/10 text-signal shrink-0">
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="text-ink text-sm">{area}</span>
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
