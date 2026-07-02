import { useState } from "react"
import { Github, Linkedin, Mail, Phone, Send } from "lucide-react"
import { profile } from "../data/portfolioData"

export default function Contact() {
  // Controlled form state. Replace handleSubmit's body with a real API
  // call (e.g. fetch to your backend, or a service like Formspree/EmailJS)
  // to actually deliver messages.
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [status, setStatus] = useState("idle") // idle | sent

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: wire this up to a real email/API service.
    console.log("Contact form submitted:", form)
    setStatus("sent")
    setForm({ name: "", email: "", message: "" })
    setTimeout(() => setStatus("idle"), 4000)
  }

  return (
    <section id="contact" className="py-24 bg-base">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <span className="section-tag">connect</span>
        <h2 className="section-heading">Get In Touch</h2>
        <p className="text-ink-muted max-w-2xl mb-12">
          Have an opportunity, project, or question? My inbox is open — reach out directly or send a message below.
        </p>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact details */}
          <div className="lg:col-span-2 space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="panel flex items-center gap-4 p-5 hover:translate-y-0"
            >
              <span className="flex items-center justify-center w-11 h-11 rounded-lg bg-signal/10 text-signal shrink-0">
                <Mail className="w-5 h-5" />
              </span>
              <div>
                <p className="text-xs text-ink-faint font-mono uppercase tracking-widest">Email</p>
                <p className="text-ink text-sm mt-0.5">{profile.email}</p>
              </div>
            </a>

            <a
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
              className="panel flex items-center gap-4 p-5 hover:translate-y-0"
            >
              <span className="flex items-center justify-center w-11 h-11 rounded-lg bg-signal/10 text-signal shrink-0">
                <Phone className="w-5 h-5" />
              </span>
              <div>
                <p className="text-xs text-ink-faint font-mono uppercase tracking-widest">Phone</p>
                <p className="text-ink text-sm mt-0.5">{profile.phone}</p>
              </div>
            </a>

            <div className="flex gap-4 pt-2">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary flex-1 justify-center"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary flex-1 justify-center"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
            </div>
          </div>

          {/* Contact form */}
          <form onSubmit={handleSubmit} className="lg:col-span-3 panel p-6 sm:p-8 space-y-5">
            <div>
              <label htmlFor="name" className="block text-xs font-mono text-ink-faint uppercase tracking-widest mb-2">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className="w-full bg-base border border-surface-border rounded-lg px-4 py-3 text-ink placeholder:text-ink-faint focus:outline-none focus:border-signal transition-colors duration-200"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-mono text-ink-faint uppercase tracking-widest mb-2">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full bg-base border border-surface-border rounded-lg px-4 py-3 text-ink placeholder:text-ink-faint focus:outline-none focus:border-signal transition-colors duration-200"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-xs font-mono text-ink-faint uppercase tracking-widest mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me a bit about the opportunity or question..."
                className="w-full bg-base border border-surface-border rounded-lg px-4 py-3 text-ink placeholder:text-ink-faint focus:outline-none focus:border-signal transition-colors duration-200 resize-none"
              />
            </div>

            <button type="submit" className="btn-primary w-full sm:w-auto justify-center">
              <Send className="w-4 h-4" />
              {status === "sent" ? "Message Sent!" : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
