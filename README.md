# Srikanth Ganji — Portfolio (Apple-inspired edition)

A light/dark, fully responsive developer portfolio in a clean, Apple-inspired product-page style (system font, generous whitespace, frosted navigation, scroll-linked text, bento tiles, project carousel) built with **React 19 + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide**, bundled with Vite.

## Quick start
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build → dist/
npm run preview   # serve the production build
```

## Editing content: one file
All text lives in **`src/data/portfolio.ts`**: profile, about, skills, experience, projects, highlights, education and contact.

Before you deploy, replace these placeholders:
| What | Where |
|---|---|
| Contact details (already filled in) | `contact` in `src/data/portfolio.ts` |
| Impact metrics (optional) | `experience[0].impact`: add `{ value, label }` entries to show metric cards; empty means hidden |
| Project GitHub / demo links | `projects[].github` / `projects[].demo` (empty means a "Private code" label, never a broken link) |
| Graduation years | `education.period` (empty means hidden) |
| Resume | swap `public/Srikanth_Ganji_Resume.pdf` for your real resume. A starter one can be regenerated with `python3 scripts/generate_resume.py` (needs `reportlab`) |

## Skill logos
Each skill in the Skills section is shown as its logo. Logos are mapped in `src/data/skillLogos.ts` (brand logos from Simple Icons, other symbols from Lucide). A skill missing from that file gets a generic icon.

## Contact form
Messages are emailed to the address in `contact.email` through [FormSubmit](https://formsubmit.co), which is free and needs no account.
- **One-time step:** the first message anyone sends triggers an "Activate form" email from FormSubmit to your inbox. Click the button in it. Until you do, messages aren't delivered.
- To use a different service, such as Formspree, set `VITE_CONTACT_ENDPOINT` in `.env` (see `.env.example`).

## Structure
```
src/
  data/portfolio.ts        ← all content
  data/skillLogos.ts       ← logo for each skill
  hooks/                   ← useTheme, useTypewriter, useActiveSection
  components/
    ui/                    ← Section, Reveal, BrandIcons
    sections/              ← Hero, Statement, About, Skills, Experience, Projects, Highlights, Education, Contact
    Laptop.tsx + CodeWindow.tsx ← laptop that opens on scroll, with the animated code window
    ui/ScrollText.tsx      ← words that light up as you scroll
    Navbar, Footer, BackToTop, NotFound
```

## Preview hosts
Some hosts, such as a Claude preview link, block downloads and requests to other sites. Build for them with:
```bash
VITE_PREVIEW=true npx vite build --base ./
```
The resume buttons then open the resume in a window on the page, the contact form shows your email instead of sending, and the 404 page is turned off.

## Blank white page after deploying?
Vercel served the source files without building them. `vercel.json` sets the build (framework Vite, output `dist`); in the Vercel dashboard also check **Settings → Build and Deployment**: Framework Preset **Vite**, Output Directory **dist**, Root Directory empty (or the folder that holds `package.json`).

## Deploying
Works as a static site on Vercel, Netlify, Cloudflare Pages or GitHub Pages.
`vercel.json` and `public/_redirects` send unknown URLs to the app, which shows the custom 404 page.
Theme choice is saved in localStorage. Animations follow the user's `prefers-reduced-motion` setting.

### GitHub Pages
`.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.
1. Push this project to a GitHub repo. Name it `<username>.github.io` for the address `https://<username>.github.io`; any other name gives `https://<username>.github.io/<repo>/`. The workflow sets the right base path either way.
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Open the **Actions** tab, wait for "Deploy to GitHub Pages" to go green, and the link appears there.
