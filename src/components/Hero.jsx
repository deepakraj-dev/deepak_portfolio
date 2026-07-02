import { useEffect, useState } from "react"
import { Download, Github, Mail, Wifi } from "lucide-react"
import { profile } from "../data/portfolioData"

// Lines "typed" into the terminal window — written like a real boot /
// status check log to reflect the networking & cloud domain.
const TERMINAL_LINES = [
  { prompt: "$", text: "whoami" },
  { prompt: ">", text: "deepak-raj-d — cloud & network support engineer" },
  { prompt: "$", text: "aws sts get-caller-identity --check" },
  { prompt: ">", text: "status: ready  |  region: ap-south-1" },
  { prompt: "$", text: "ping -c 1 uptime.deepakraj.dev" },
  { prompt: ">", text: "64 bytes: time=12ms  connection stable ✔" },
]

export default function Hero() {
  // Drives the typewriter effect for the terminal signature element.
  const [visibleLines, setVisibleLines] = useState(0)

  useEffect(() => {
    if (visibleLines >= TERMINAL_LINES.length) return
    const timeout = setTimeout(() => setVisibleLines((n) => n + 1), 550)
    return () => clearTimeout(timeout)
  }, [visibleLines])

  return (
    <section
      id="home"
      className="relative pt-32 pb-24 sm:pt-40 sm:pb-32 overflow-hidden bg-base"
    >
      {/* Subtle network grid background, faded toward the edges */}
      <div
        className="absolute inset-0 bg-grid-pattern bg-grid opacity-30"
        style={{
          maskImage: "radial-gradient(ellipse at center, black 20%, transparent 75%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 20%, transparent 75%)",
        }}
      />
      {/* Floating accent glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-signal/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: intro copy */}
        <div>
          <span className="section-tag">status: open to opportunities</span>

          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-ink mt-4 leading-[1.1]">
            {profile.name}
          </h1>

          <p className="mt-3 font-mono text-signal text-lg sm:text-xl flex items-center gap-2">
            <Wifi className="w-5 h-5" />
            {profile.title}
          </p>

          <p className="mt-6 text-ink-muted text-base sm:text-lg leading-relaxed max-w-xl">
            {profile.tagline}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a href={profile.resumeUrl} download className="btn-primary">
              <Download className="w-4 h-4" />
              Download Resume
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              <Github className="w-4 h-4" />
              View GitHub
            </a>
            <a href="#contact" className="btn-secondary">
              <Mail className="w-4 h-4" />
              Contact Me
            </a>
          </div>
        </div>

        {/* Right: signature terminal window element */}
        <div className="relative">
          <div className="panel bg-surface/80 backdrop-blur-sm shadow-2xl shadow-black/40 hover:translate-y-0">
            {/* Terminal chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-surface-border">
              <span className="w-3 h-3 rounded-full bg-red-400/70" />
              <span className="w-3 h-3 rounded-full bg-alert/70" />
              <span className="w-3 h-3 rounded-full bg-signal/70" />
              <span className="ml-3 font-mono text-xs text-ink-faint">
                deepak@cloud-console:~
              </span>
            </div>

            {/* Terminal body with the typewriter status log */}
            <div className="p-5 font-mono text-sm space-y-2 min-h-[220px]">
              {TERMINAL_LINES.slice(0, visibleLines).map((line, i) => (
                <p key={i}>
                  <span className={line.prompt === "$" ? "text-signal" : "text-ink-faint"}>
                    {line.prompt}
                  </span>{" "}
                  <span className={line.prompt === "$" ? "text-ink" : "text-ink-muted"}>
                    {line.text}
                  </span>
                </p>
              ))}
              {visibleLines < TERMINAL_LINES.length && (
                <span className="inline-block w-2 h-4 bg-signal animate-blink align-middle" />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
