# Babu Dinesh Singh University — Website Redesign

A modern, editorial redesign of the Babu Dinesh Singh University (Garhwa, Jharkhand) website, built with React, Vite and TypeScript.

## Highlights
- Editorial serif + modern sans design system with a cream / forest / saffron palette
- 7 fully routed pages: Home, About, Academics, Admissions, Campus, Notices, Contact
- Interactive programme explorer (70+ programmes, 16 faculties) with search, level filters and detail modals
- Animated stats, scroll reveals, marquees, testimonial slider, gallery lightbox, FAQ accordion
- Contact form and official notices/links wired to the university's live assets and documents
- Fully responsive, accessible (skip link, focus states, reduced-motion support)

## Stack
- React 18 + TypeScript + React Router
- Vite
- Custom CSS design system (no UI framework)
- lucide-react icons

## Develop
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Deploy to Cloudflare Pages
```bash
npx wrangler pages deploy dist --project-name=bdsu --branch=main
```

## Content source
All programme, leadership, contact, notice and news information is drawn from the official BDSU website (bdsu.ac.in).
