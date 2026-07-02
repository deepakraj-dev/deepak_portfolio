import { Github, Linkedin, Mail, TerminalSquare } from "lucide-react"
import { profile } from "../data/portfolioData"

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-surface-border bg-base-soft">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <a href="#home" className="flex items-center gap-2 font-display font-semibold text-ink">
          <TerminalSquare className="w-5 h-5 text-signal" />
          Deepak<span className="text-signal">.</span>Raj
        </a>

        <div className="flex items-center gap-5 text-ink-muted">
          <a href={`mailto:${profile.email}`} aria-label="Email" className="hover:text-signal transition-colors">
            <Mail className="w-5 h-5" />
          </a>
          <a href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-signal transition-colors">
            <Github className="w-5 h-5" />
          </a>
          <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-signal transition-colors">
            <Linkedin className="w-5 h-5" />
          </a>
        </div>

        <p className="font-mono text-xs text-ink-faint">
          © {year} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
