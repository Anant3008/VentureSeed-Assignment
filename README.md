# IntelliToggle — Homepage

## Live Demo
[Deployed URL — add after deployment]

## Stack
- **Nuxt 3** (v4.3.1) — Vue 3 meta-framework with SSR support
- **Vue 3** (v3.5.29) — Composition API with `<script setup>`
- **TailwindCSS** — Utility-first CSS, mobile-first responsive design
- **TypeScript** — Type-safe component props and utilities

## Setup

```bash
# Install dependencies
npm install

# Start development server at http://localhost:3000
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
app/
├── app.vue                 # Root layout (Header → main sections → Footer)
├── components/
│   ├── Header.vue          # Sticky nav with mobile hamburger menu
│   ├── Hero.vue            # Hero section with CTAs
│   ├── TrustedBy.vue       # Partner logos strip
│   ├── WhatIs.vue          # Product description + mockup
│   ├── OpenFeature.vue     # OpenFeature integration section
│   ├── ControlPower.vue    # 3 feature cards (Connect, Flags, Ship)
│   ├── DartPowered.vue     # Comparison table
│   ├── DartAI.vue          # AI features (4 cards) + email CTA
│   ├── Pricing.vue         # Pricing card + CTA
│   ├── WhyTeams.vue        # 3 benefit cards + case note CTA
│   ├── Footer.vue          # CTA hero + footer with links + newsletter
│   └── Button.vue          # Reusable button component
├── utils/
│   └── svg-paths.ts        # Centralized SVG path data
└── public/
    └── images/             # Static assets
pixelay/
├── notes.md                # Pixelay overlay comparison notes
```

## Design Fidelity
See `/pixelay/` for Pixelay overlay comparison notes (desktop & mobile).

- **Desktop**: 1920px viewport
- **Mobile**: 393px viewport (iPhone 14 Pro)
- **Breakpoint**: Mobile-first with `lg:` (1024px) for desktop layouts

## Notes & Tradeoffs

- **Arbitrary Tailwind values**: Used `w-[1394px]`, `px-[120px]`, etc. to match Figma measurements pixel-perfectly. Trade-off: less reusable than Tailwind scale, but maximizes visual fidelity.
- **Inline font families**: Used `font-['DM_Sans']` in templates alongside Tailwind config `font-sans` definition for precise Figma matching.
- **SVG paths centralized**: All SVG path data is in `app/utils/svg-paths.ts` to keep templates clean and avoid duplication.
- **Image-based TrustedBy logos**: Used a single image for partner logos instead of individual SVGs for simplicity and accuracy.

## Accessibility

- **Semantic HTML**: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>` used throughout
- **ARIA attributes**: `aria-expanded`, `aria-controls`, `aria-label` on mobile menu toggle
- **Keyboard navigation**: Escape key closes mobile menu, focus-visible ring styles on all interactive elements
- **Form elements**: Real `<input>` and `<button>` elements with associated `<label>` for email forms
- **Image accessibility**: `alt` text on all meaningful images, `loading="lazy"` for performance
- **Color contrast**: WCAG AA compliant — white text on `#42389E` (7.9:1 ratio)

---

Built for the VentureSeed frontend assignment.
