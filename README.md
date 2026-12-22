# Hafiz Aryan Siregar — Portfolio

Personal portfolio website for **Hafiz Aryan Siregar**, built with Next.js (App Router, static export).

- **Primary domain** — `https://hafizaryan.cv`, configured in `src/lib/site.ts`
- **Locales** — English (`/`) and Indonesian (`/id/`)
- **Theme:** Light mode only

---

## Tech Stack

| Layer | Technology | Notes |
| --- | --- | --- |
| Framework | Next.js `^15.5.4` | App Router, `output: "export"`, `trailingSlash: true`, `images.unoptimized: true` |
| UI Library | React `^19.1.1` | Server Components by default; `"use client"` only where interactivity/browser APIs are needed |
| Language | TypeScript `^5.7.3` | Strict mode enabled (`tsconfig.json`), `@/*` path alias mapped to `./src/*` |
| Styling | Tailwind CSS `^4.1.13` | Configured via `@tailwindcss/postcss` and CSS tokens in `src/app/globals.css` |
| i18n | `next-intl` `^4.3.4` | Static routing for `en` (default) and `id` with `localePrefix: "as-needed"` |
| Animations | `aos` `^2.3.4` | Initialized in `src/components/aos-provider.tsx` |
| Typography & Icons | `next/font/google`, Font Awesome 6.7.2, Devicon | `Schibsted_Grotesk` (sans) + `JetBrains_Mono` (mono) |

---

## Project Structure

```text
.
├── messages/
│   ├── en.json                    # English copy & metadata
│   └── id.json                    # Indonesian copy & metadata
├── public/
│   ├── CNAME                      # GitHub Pages CNAME (copied to out/)
│   ├── skills/                    # Local skill icons (vscode.svg, metamuse.png)
│   └── ...                        # Favicons & site.webmanifest
├── src/
│   ├── app/
│   │   ├── [locale]/
│   │   │   ├── layout.tsx         # Locale validation, generateStaticParams, localized metadata
│   │   │   └── page.tsx           # Non-default locale home pages
│   │   ├── globals.css            # Tailwind v4 import, CSS theme tokens, custom component styles
│   │   ├── icon.png               # App icon (also imported by Navbar)
│   │   ├── layout.tsx             # Root HTML shell, Google Fonts, icon CDNs, SiteSkeleton, GithubIoRedirect
│   │   ├── page.tsx               # English portfolio at "/"
│   │   ├── robots.ts              # Static robots.txt generator
│   │   └── sitemap.ts             # Static sitemap.xml generator (/, /id/, /links/)
│   ├── assets/
│   │   └── foto-profil-siluet-hero.png
│   ├── components/
│   │   ├── about.tsx              # About section
│   │   ├── aos-provider.tsx       # Client wrapper initializing AOS
│   │   ├── bootcamp.tsx           # Bootcamp timeline section
│   │   ├── contact.tsx            # Contact card (mailto, GitHub, LinkedIn)
│   │   ├── education.tsx          # Education section
│   │   ├── experience.tsx         # Work experience section
│   │   ├── footer.tsx             # Fixed reveal footer + desktop Back-to-Top + mobile EN/ID toggle
│   │   ├── github-io-redirect.tsx # Redirects the legacy GitHub Pages host to the primary domain
│   │   ├── locale-home.tsx        # Portfolio sections and JSON-LD for both languages
│   │   ├── localized-html.tsx     # Document language for each exported page
│   │   ├── hero.tsx               # Full-height hero poster with silhouette, wordmark, and tagline
│   │   ├── locale-switch.tsx      # Desktop EN/ID switcher used inside Navbar
│   │   ├── mobile-dock.tsx        # Bottom navigation dock (mobile only, < 768px)
│   │   ├── navbar.tsx             # Floating pill top navbar (desktop only, >= 768px)
│   │   ├── projects.tsx           # Sticky stacked project cards + scroll-linked scale progress
│   │   ├── recommendations.tsx    # LinkedIn recommendations carousel/quote view
│   │   ├── site-skeleton.tsx      # Initial loading overlay tailored for mobile and desktop layouts
│   │   └── skills.tsx             # Categorized tech & AI tools grid
│   └── i18n/
│       ├── metadata.ts            # Localized metadata and WebSite, ProfilePage and Person JSON-LD
│       ├── paths.ts               # Canonical URLs and hreflang links shared with the sitemap
│       ├── request.ts             # next-intl request config loading messages/<locale>.json
│       └── routing.ts             # Locale list (["en", "id"]), defaultLocale: "en", localePrefix: "as-needed"
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- **Node.js 22**
- **npm**

### Commands

```bash
# Install dependencies
npm install

# Start development server (http://localhost:3000)
npm run dev

# Typecheck
npx tsc --noEmit

# Build static export into ./out
npm run build
```

> **Windows PowerShell note:** If `npm` is blocked by execution policy (`npm.ps1 cannot be loaded`), run `npm.cmd` and `npx.cmd` instead.
>
> **Dev server note:** Do not run `npm run build` while `npm run dev` is running in the same workspace, as both write to `.next/` and can cause missing-manifest errors in `next dev`.

---

## Navigation & Responsive Behavior

- **Desktop (`>= 768px`):**
  - Floating pill top navbar (`src/components/navbar.tsx`, `max-w-[1120px]`) with scroll-spy, `LocaleSwitch`, and `#contact` CTA.
  - Floating Back-to-Top button (`src/components/footer.tsx`) at `bottom-6 right-6` after scrolling past `#top`.
- **Mobile (`< 768px`):**
  - Top navbar is hidden.
  - Bottom navigation dock (`src/components/mobile-dock.tsx`) handles section navigation (`about`, `experience`, `projects`, `contact`).
  - Always-visible floating `EN` / `ID` toggle button (`src/components/footer.tsx`) sits at `bottom-24 right-6` above the bottom dock.

---

## Internationalization (i18n)

- Translation strings live in `messages/en.json` and `messages/id.json`.
- Both files should keep identical key structures.
- The default locale is served at `/` and is the `x-default` fallback. Other locales are generated by `generateStaticParams()` under `src/app/[locale]/`.

---

## Deployment

Run `npm run build` to generate the static site in `out/`. If the primary domain changes, update `SITE_ORIGIN` in `src/lib/site.ts` before building. Check the canonical links in the exported HTML against `out/sitemap.xml` and the sitemap URL in `out/robots.txt`.

---

## Notes for AI Assistants

When modifying this repository, keep these invariants in mind:

1. **Static export only:** `next.config.ts` uses `output: "export"`. Do not introduce server-only runtime features (API routes, dynamic SSR without `generateStaticParams`, middleware, or `next/image` server optimization).
2. **Keep `en.json` and `id.json` in sync:** Whenever adding, renaming, or removing translation keys in `messages/en.json`, update `messages/id.json` (and vice versa).
3. **Light mode only:** Dark mode (`next-themes` and `.dark` CSS rules) was intentionally removed; do not reintroduce `dark:` variants unless dark mode support is explicitly requested.
4. **Skeleton parity:** `src/components/site-skeleton.tsx` mirrors both the mobile layout (no top bar, bottom dock + floating language button) and the desktop layout (floating pill top bar + full-height hero). Update it if the above-the-fold layout changes.
5. **Verify before finishing:** Run `npx tsc --noEmit` (and `npm run build` when `next dev` is not running) to confirm static export succeeds cleanly.

### Security and external assets

- Font Awesome and Devicon load from npm packages (pinned) and skill icons live in `public/skills/`. The site makes no third-party asset requests, apart from fonts that `next/font/google` self-hosts at build time.
- GitHub Pages cannot send custom HTTP headers. `src/app/layout.tsx` sets a Content-Security-Policy and a referrer policy through `<meta>` tags in production builds. `frame-ancestors`, `X-Frame-Options`, and `X-Content-Type-Options` cannot be set this way. To get them, put a proxy such as Cloudflare in front of the site.
- `/en/` redirects to `/` through a static meta refresh page (`src/app/en/page.tsx`).