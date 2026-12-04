# Ayomide Daniyan — Developer Portfolio

Production-grade developer portfolio built with **Vite**, **React**, **Tailwind CSS**, **Framer Motion**, and **GSAP**.

Design aesthetic: **"Swiss Hardware Studio"** — high-contrast obsidian matte canvas (`#09090B`), architectural hairlines (`rgba(255,255,255,0.08)`), International Orange accents (`#FF4D00`), Plus Jakarta Sans, Instrument Serif italic, and JetBrains Mono.

---

## 🚀 Quick Start

### 1. Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 2. Production Build
```bash
npm run build
```
Generates an optimized bundle in the `./dist` folder with split vendor chunks.

### 3. Preview Production Build
```bash
npm run preview
```

---

## 📁 Architecture & File Structure

```
ayomide-portfolio/
├── api/
│   └── contact.js            # Vercel serverless contact endpoint (Web3Forms)
├── public/
│   └── guitar.html           # Embedded Canvas & Web Audio API synthesizer
├── src/
│   ├── components/
│   │   ├── TopBar.jsx         # Fixed precision navigation, Lagos WAT clock, ⌘K trigger
│   │   ├── Hero.jsx           # Editorial headline, GSAP reveals, device frame preview
│   │   ├── Works.jsx          # Asymmetric editorial grid of flagship projects
│   │   ├── ProjectMedia.jsx   # Project reference image with schematic fallback
│   │   ├── ProjectPreviews.jsx# Schematic fallback previews for cards & drawers
│   │   ├── CaseStudyDrawer.jsx# Slide-in deep-dive panel with problem, architecture, stack
│   │   ├── Stack.jsx          # Swiss spec sheet (capabilities, tools, motion, data)
│   │   ├── Proof.jsx          # Bento grid: LASU Hackathon, GDG, TDD, Audio Easter Egg
│   │   ├── Contact.jsx        # Dual-track: Project brief builder & role inquiry
│   │   ├── Footer.jsx         # Restrained footer with live clock and social links
│   │   ├── CommandPalette.jsx # ⌘K keyboard spotlight navigation
│   │   ├── GuitarEasterEgg.jsx# Interactive modal running the audio engine
│   │   └── ui/
│   │       └── Toast.jsx      # Spring-animated clipboard feedback toast
│   ├── data/
│   │   └── portfolio.js       # SINGLE SOURCE OF TRUTH: edit all text/links here
│   ├── hooks/
│   │   └── useLagosTime.js    # Live Lagos (WAT) clock hook
│   ├── App.jsx                # Layout orchestration & state coordination
│   ├── index.css              # Tailored design system tokens & noise overlay
│   └── main.jsx               # React DOM entry point
├── index.html                 # Google Fonts preconnect & metadata
├── vercel.json                # SPA fallback, API routing, cache headers
├── CHANGELOG.md               # Changes and outstanding project work
├── .env.example               # Required server-side environment variables
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## ⚙️ How to Update Your Information

All portfolio text, links, projects, and contact info live in a single centralized file:  
`src/data/portfolio.js`

### Adding Your Twitter / X Handle
Open `src/data/portfolio.js` and update:
```javascript
twitter: 'https://x.com/your_handle',
```

### Contact Form Endpoint (Web3Forms)

The project brief form posts to `api/contact.js`, a Vercel serverless function that forwards the
submission to Web3Forms. Create a Web3Forms access key for the destination inbox, then add it as
`WEB3FORMS_ACCESS_KEY` in Vercel (Production and Preview) or in a local `.env.local` file:

```bash
WEB3FORMS_ACCESS_KEY=your_access_key
```

Use `vercel dev` instead of `npm run dev` when testing the endpoint locally. If the key is missing,
the form shows an error and falls back to a prefilled `mailto:` draft.

### Adding Project Live Links or Screenshots
Each project object in `PROJECTS` has:
- `live`: Deployment URL (e.g., `https://rawshare-two.vercel.app/` or `https://play-rave.vercel.app`)
- `github`: Repository link
- `decisions`: Key engineering choices displayed in the case study drawer
- `image`: Cover image path, e.g. `/images/projects/edufi.webp`
- `imageAlt`: Descriptive alt text for accessibility
- `gallery`: Optional array of individual screen paths shown in the case study drawer

Cover images live in `public/images/projects/`. The individual reference screen crops used in the
case-study drawer are in `public/images/projects/screens/`. If a project has no `image` (or the
file fails to load), the card automatically falls back to the schematic preview in
`ProjectPreviews.jsx`.

---

## 🎨 Design System Tokens

- **Canvas Background:** `#09090B` (obsidian with ~3.2% SVG fractal noise overlay)
- **Surfaces:** `#111114` (cards) → `#16161A` (hover elevation)
- **Primary Ink:** `#F4F3EF` (warm off-white)
- **Muted Ink:** `#8E8E9A` (metadata, labels, descriptions)
- **Accent:** `#FF4D00` (International Orange — active states, tags, primary CTAs)
- **Status Indicator:** `#22C55E` (pulsing dot for availability)
- **Hairlines:** `1px solid rgba(255, 255, 255, 0.08)`

---

## 🎸 Signature Feature: Kinetic Strings & Drums
Located in `public/guitar.html`, this 1,025-line zero-dependency audio synthesizer runs entirely on the browser's native **Canvas API** and **Web Audio API**:
- Physics-based damped string harmonic oscillator
- Standard guitar tuning (E2–E4)
- Live interactive musical staff notation
- Triggerable via the **Proof** section or **⌘K** command palette
