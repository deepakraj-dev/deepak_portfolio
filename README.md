# Deepak Raj D — Portfolio

A modern, responsive, dark-themed portfolio built with **React.js (Vite)** and **Tailwind CSS**,
themed around a cloud/network-console aesthetic (terminal window, signal-cyan accent, grid
background) to match a Cloud Engineer / Network Support profile.

## 📁 Folder Structure

```
portfolio/
├── index.html                 # HTML entry point (fonts, meta tags, #root div)
├── package.json                # Dependencies & npm scripts
├── vite.config.js              # Vite bundler config
├── tailwind.config.js          # Tailwind theme tokens (colors, fonts, animations)
├── postcss.config.js           # PostCSS config (Tailwind + Autoprefixer)
├── README.md
├── public/
│   └── resume.pdf              # <-- Add your resume PDF here (referenced by Hero's Download button)
└── src/
    ├── main.jsx                 # React root render
    ├── App.jsx                  # Assembles all sections
    ├── index.css                 # Tailwind directives + shared utility classes
    ├── data/
    │   └── portfolioData.js      # ALL editable content (name, skills, projects, etc.)
    └── components/
        ├── Navbar.jsx            # Sticky nav with smooth scroll + mobile menu
        ├── Hero.jsx               # Hero section with animated terminal signature element
        ├── About.jsx              # About Me section
        ├── Skills.jsx              # Skill cards (Frontend/Backend/Cloud/Networking/Tools)
        ├── Projects.jsx            # Project cards with GitHub links
        ├── Experience.jsx          # Work experience timeline
        ├── Education.jsx           # Education cards
        ├── Contact.jsx              # Contact info + working contact form (client-side)
        └── Footer.jsx                # Footer with social links & copyright
```

## 🚀 Step-by-Step Setup

1. **Create the project folder and paste in these files**, or scaffold fresh and copy the
   `src/`, `public/`, and config files over:
   ```bash
   npm create vite@latest portfolio -- --template react
   cd portfolio
   ```

2. **Install dependencies** (React, Vite, Tailwind, and `lucide-react` for icons):
   ```bash
   npm install
   npm install -D tailwindcss postcss autoprefixer
   npm install lucide-react
   ```

3. **Add your resume**: place your PDF at `public/resume.pdf` (the Hero "Download Resume"
   button links to `/resume.pdf`).

4. **Update your links**: open `src/data/portfolioData.js` and replace the placeholder
   `githubUrl` and `linkedinUrl` values with your real profile URLs.

5. **Run the dev server**:
   ```bash
   npm run dev
   ```
   Visit the printed local URL (typically `http://localhost:5173`).

6. **Build for production**:
   ```bash
   npm run build
   ```
   Output is generated in the `dist/` folder — deploy it to Netlify, Vercel, GitHub Pages, or
   any static host.

7. **Preview the production build locally** (optional):
   ```bash
   npm run preview
   ```

## ✏️ Editing Content

Almost everything on the page (name, title, bio, skills, projects, experience, education,
contact info) is centralized in **`src/data/portfolioData.js`** — edit that file rather than
the component markup for quick content changes.

## 🎨 Design Notes

- **Theme**: dark "network console" palette — deep navy background (`#080D17`), cyan "signal"
  accent (`#22D3EE`) for links/highlights, amber for secondary accents.
- **Type**: Space Grotesk (headings), Inter (body copy), JetBrains Mono (labels, tags, terminal
  text) — loaded via Google Fonts in `index.html`.
- **Signature element**: an animated terminal window in the Hero section that "types out" a
  status-check log, echoing the networking/cloud domain.
- Fully responsive (mobile-first Tailwind breakpoints), with hover-lift effects on all cards
  and buttons.

## 📬 Wiring Up the Contact Form

The contact form in `Contact.jsx` currently logs submissions to the console and shows a
"Message Sent!" confirmation. To make it functional, connect `handleSubmit` to a real service,
e.g. [Formspree](https://formspree.io), [EmailJS](https://www.emailjs.com), or your own backend
API endpoint.
