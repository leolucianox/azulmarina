# CLAUDE.md

Guidance for Claude Code (and humans) working in this repository.

## Project

**AZUL MARINA** — a single-page marketing site for a fictional luxury beachfront
real-estate development in Jurerê Internacional, Florianópolis (Brazil). It is a
portfolio piece: an editorial, single-narrative landing page that sells identity
and lifestyle rather than converting a catalogue. All content is fictional and
all photography is served from the Unsplash CDN.

Language of the UI: **pt-BR**. Code, comments and identifiers: English.

## Tech stack

- **Next.js 15** (App Router) + **React 19**
- **TypeScript** (strict)
- **Tailwind CSS v4** (config-less; tokens declared in `app/globals.css` via `@theme`)
- **Framer Motion** for entrance/scroll animations
- **Lenis** for momentum smooth-scrolling
- **lucide-react** for icons
- `puppeteer-core` (dev only) drives the screenshot scripts in `.shots/`

## Commands

```bash
npm run dev     # start dev server (http://localhost:3000)
npm run build   # production build — run this before pushing/deploying
npm start       # serve the production build
npm run lint    # next lint (no eslint config committed, so this is a no-op-ish)
```

> Stop the dev server before running `npm run build` on Windows — a running dev
> server locks `.next/` and the build fails with `EPERM ... .next\trace`.

## Architecture

The page is a vertical stack of self-contained sections composed in
`app/page.tsx`. There is no routing beyond `/`; everything is one static page
(`○ prerendered as static content`).

```
app/
  layout.tsx        # fonts (Anton/Inter/Space Mono), <html lang="pt-BR">, metadata
  page.tsx          # composes the section stack + fixed overlays
  globals.css       # Tailwind import + @theme design tokens + typography primitives
components/
  layout/           # fixed overlays: FixedLogo, WhatsappButton, SmoothScroll (Lenis)
  sections/         # one file per page section (Hero, Concept, Differentials,
                    #   Gallery, Typologies, Faq, Contact) + Footer
  ui/               # reusable presentational pieces (cards, headings, buttons)
lib/
  data.ts           # ALL site copy + image URLs + types. Single source of content.
  motion.ts         # shared Framer Motion variants + signature easing
```

### Key conventions

- **Content lives in `lib/data.ts`.** To change copy, prices, FAQ, gallery photos
  or typologies, edit the exported constants there — sections just render them.
  Do not hard-code copy inside components.
- **Images** come from Unsplash via the `img(id)` helper in `data.ts`. Remote
  host is allow-listed in `next.config.mjs` and `images.unoptimized = true`, so
  photos are served straight from the CDN (no Next image optimizer round-trip).
  This keeps the build static and avoids a Vercel image-optimization dependency.
- **Design tokens** are defined once in `app/globals.css` under `@theme`. The
  token *names* are inherited from the original template (`brand-yellow`,
  `off-yellow`, `goldenrod`, …) but the *values* are the AZUL MARINA palette:
  soft off-white-blue page, deep navy ink, restrained gold accent. Use the
  Tailwind utilities they generate (`bg-navy`, `text-goldenrod`, `bg-off-yellow`,
  etc.) rather than raw hex.
- **Typography**: use the `.t-display` / `.t-label` / `.t-body` / `.t-mono`
  helper classes (defined in `globals.css`) instead of re-specifying font stacks.
- **Animations**: reuse the variants from `lib/motion.ts` (`reveal`,
  `slideUpChild`, `staggerContainer`, `fadeIn`) and the `EASE_OUT_EXPO` easing so
  motion stays consistent across sections.
- Components that use hooks, Framer Motion, or browser APIs are Client
  Components (`"use client"`).

## Deployment (Vercel)

- Zero-config: Vercel auto-detects Next.js. No env vars are required.
- The site is fully static, so it deploys as static output + minimal JS.
- Before pushing, run `npm run build` locally and confirm it ends with the route
  table and no errors.
- `package.json` `name` and `package-lock.json` are kept in sync (run
  `npm install` after editing `package.json` to avoid `npm ci` mismatches).

## Notes

- `.shots/` (screenshot scripts + PNGs) and `refs/` (original template
  reference dumps) are dev-only scratch and are git-ignored — they are not part
  of the app and are never imported.
