# AGENTS.md

Project conventions for AI agents and humans editing this codebase.

## Original request
https://builder.hotcode.ai create or clone this site exactly same

## Goal
Build a pixel-perfect clone of the HotCode Builder AI landing page with all 5 pages (Home, Pricing, Examples, FAQ, Contact Us) using Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

## Project type
landing-page

## Design system — match this exactly
- Color tokens: `--background: #F8F7FF`, `--foreground: #1E1B4B`, `--muted: #6B7280`, `--primary: #7C3AED`, `--accent: #A78BFA`, `--border: #EDE9FE`
- Fonts: Inter

## Existing components — reuse these, don't create near-duplicates
- Footer (components/Footer.tsx)
- LanguageToggle (components/LanguageToggle.tsx)
- LocaleProvider (components/LocaleProvider.tsx)
- Navbar (components/Navbar.tsx)

## Existing i18n namespaces
Every translation key must be namespaced (`hero.title`, never a bare `title`) so two components never collide on the same catalog slot. Reuse one of these, or pick a new, distinct name:
`changelog`, `contact`, `docs`, `examples`, `examples-hero`, `faq`, `footer`, `generate`, `nav`, `pricing`, `projects`

When editing or adding pages: preserve the design system above, reuse existing components and the shared nav data file, and keep the established structure and tone.
