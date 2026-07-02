import { useEffect, useState } from "react"
import { Menu, X, TerminalSquare } from "lucide-react"
import { navLinks, profile } from "../data/portfolioData"

// Fixed top navigation bar with a scroll-aware background and a
// mobile-friendly slide-down menu. Links use native anchor hrefs so
// `scroll-behavior: smooth` (set in index.css) handles smooth scrolling.
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const handleLinkClick = () => setIsOpen(false)

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-base/90 backdrop-blur-md border-b border-surface-border" : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        {/* Logo / brand mark */}
        <a href="#home" className="flex items-center gap-2 font-display font-semibold text-ink">
          <TerminalSquare className="w-5 h-5 text-signal" />
          <span>
            Deepak<span className="text-signal">.</span>Raj
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8 font-mono text-sm text-ink-muted">
          {navLinks.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="hover:text-signal transition-colors duration-200"
              >
                <span className="text-signal/60">0{i}.</span> {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={`mailto:${profile.email}`}
          className="hidden md:inline-flex btn-secondary !py-2 !px-4 text-sm"
        >
          Say hello
        </a>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden text-ink"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu panel */}
      {isOpen && (
        <div className="md:hidden bg-base/95 backdrop-blur-md border-b border-surface-border px-5 pb-6">
          <ul className="flex flex-col gap-4 pt-2 font-mono text-sm text-ink-muted">
            {navLinks.map((link, i) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className="block py-1 hover:text-signal transition-colors duration-200"
                >
                  <span className="text-signal/60">0{i}.</span> {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
