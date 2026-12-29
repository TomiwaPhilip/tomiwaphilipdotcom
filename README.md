# tomiwaphilip.com

Personal site of Tomiwa Philip — entrepreneur (Shakes Labs), builder, and writer at the intersection of **AI** and **Web3**.

> *"The Settlement Engine"* — a persistent WebGL Trust Core morphs across scroll phases as you move through the work.

Replaces the legacy `tomiwaphilip.rf.gd` site. Designed to rank first for the name *"Tomiwa Philip"* on Google.

---

## Stack

| Layer | Choice |
| --- | --- |
| Framework | **Next.js 16** (App Router, Turbopack) |
| UI runtime | **React 19** |
| Styles | **Tailwind v4** (`@theme inline` tokens, no config file) |
| Motion | **motion/react** (rebranded Framer Motion) + **Lenis** smooth scroll |
| 3D | **three** + **@react-three/fiber** + **drei** + **postprocessing** |
| State | **zustand** (`useScene`) |
| Audio | **Tone.js** (lazy-loaded on enable) |
| Type | **TypeScript** strict, ESLint flat config |
| Fonts | Inter (sans), JetBrains Mono (mono), Fraunces SOFT/WONK (display), Instrument Serif Italic (serif) |

Palette: `bg #0a0a0b` · `fg #f4f4f2` · `muted #7a7a74` · `chartreuse #d4ff3a` (AI axis) · `violet #5b2bff` (Web3 axis).

---

## Local development

```bash
npm install
npm run dev          # http://localhost:3000  (Turbopack)
npm run build        # production build
npm run start        # serve the production build
npm run lint         # eslint
```

Prefers Node 20+.

If port 3000 is busy:

```bash
lsof -ti:3000 -ti:3001 | sort -u | xargs -r kill -9
```

---

## Project layout

```
src/
├─ app/
│  ├─ layout.tsx              # root, metadata, JSON-LD, font + provider wiring
│  ├─ page.tsx                # homepage composition
│  ├─ globals.css             # design tokens + utilities (Tailwind v4)
│  ├─ opengraph-image.tsx     # OG image generator
│  ├─ robots.ts / sitemap.ts  # search-engine surfaces
│  ├─ work/[slug]/page.tsx    # case studies (static, generateMetadata + Article JSON-LD)
│  ├─ writing/[slug]/page.tsx # long-form placeholders
│  └─ lab/page.tsx            # konami-unlocked playground (v1.1)
├─ components/
│  ├─ ClientChrome.tsx        # client-only wrapper for SceneRoot, Cursor, easter eggs
│  ├─ three/                  # SceneRoot, TrustCore, shaders
│  ├─ sections/               # Hero, About, Missions, Timeline, SkillsCloud, Writing, Now, Contact, Footer
│  ├─ ui/                     # primitives (Counter, MagneticButton, ScrambleText, …)
│  └─ easter/                 # TerminalOverlay, KonamiProvider, ConsoleSig
├─ content/                   # missions, writing, timeline (typed data)
└─ lib/                       # store, lenis, motion
```

### Key design notes

- The 3D Trust Core lives **inside** `<body>` at `z-index: -10`. The body must stay transparent; the page background is set on `html` only. (Painting bg on the body hides the canvas.)
- `next/dynamic({ ssr: false })` is used for the Canvas wrapper, terminal overlay, and konami provider — they must never SSR.
- Reduced motion is honored everywhere: Lenis bails, the scene falls back to a static gradient, counters skip animation.
- React 19 dropped the dynamic JSX namespace shortcut, so `ScrambleText` uses `createElement(as, …)` instead of `<Tag>`.

---

## Easter eggs

| Trigger | Effect |
| --- | --- |
| `~` or `⌘K` / `Ctrl+K` | Open terminal overlay — `help`, `about`, `work`, `contact`, `cv`, `theme`, `sound` |
| `↑ ↑ ↓ ↓ ← → ← → b a` | Unlock the lab — redirects to `/lab` |
| Open DevTools console | Console signature greeting |

---

## Managing Content (Catalogue, Writing & Google Photos)

### 1. Career Work Catalogue (`/work`)
- Add or update career projects in `src/lib/catalogue.ts` (`careerCatalogue`).
- Add deep case studies in `src/lib/content.ts` (`missions`) to generate `/work/[slug]` pages automatically.

### 2. Blog Posts, Fiction & Poetry (`/writing`)
Drop any `.md` file into `content/writing/essays/`, `content/writing/fiction/`, or `content/writing/poetry/` (see `content/writing/README.md` for frontmatter). Poetry automatically preserves exact stanza and line breaks. Every piece is added to `/writing`, `/sitemap.xml`, `/feed.xml`, and `/llms.txt`.

### 3. Google Photos Integration (`/gallery`)
Publish your public Google Photos speaking & personal albums in either of two ways:

1. **Live Auto-Sync (Recommended):** Add your public Google Photos share URLs to `.env.local` or Vercel Environment Variables:
   ```bash
   GOOGLE_PHOTOS_SPEAKING_ALBUM_URL="https://photos.app.goo.gl/YOUR_SPEAKING_ALBUM"
   GOOGLE_PHOTOS_PERSONAL_ALBUM_URL="https://photos.app.goo.gl/YOUR_PERSONAL_ALBUM"
   ```
   Next.js fetches and caches (`revalidate: 3600`) high-resolution `lh3.googleusercontent.com` frames automatically.

2. **Curated CLI Import (for custom titles, event names & captions):**
   ```bash
   npm run import:photos -- "https://photos.app.goo.gl/YOUR_ALBUM" --category=speaking --event="Tech Conf Abuja" --location="Abuja, Nigeria"
   ```
   Imported entries are saved to `src/lib/gallery-data.json`, where you can edit captions or add local images from `public/gallery/`.

---

## SEO & AI GEO

- Canonical metadata, OpenGraph, and Twitter cards on every route (`/`, `/work`, `/work/[slug]`, `/ai`, `/writing`, `/writing/[slug]`, `/gallery`, `/lab`).
- `/llms.txt` and `/llms-full.txt` machine-readable career & AI engineering dossiers for AI search engines (ChatGPT, Perplexity, Claude, Gemini).
- `robots.txt` explicitly allows `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `PerplexityBot`, and `Google-Extended`.
- RSS feed at `/feed.xml` + rich Schema.org JSON-LD (`Person`, `WebSite`, `ProfilePage`, `FAQPage`, `CollectionPage`, `Blog`, `BlogPosting`, `ShortStory`, `ImageGallery`, `Article`, `BreadcrumbList`).

### Post-launch checklist

1. **Google Search Console** — verify ownership via `metadata.verification.google` on the root layout, then submit `https://www.tomiwaphilip.com/sitemap.xml`.
2. **Bing Webmaster Tools** — submit the same sitemap.
3. **301 redirect** from `tomiwaphilip.rf.gd` if the host allows it — preserves any existing link equity.
4. Validate JSON-LD with [Google's Rich Results Test](https://search.google.com/test/rich-results).
5. Preview OG image with [opengraph.xyz](https://www.opengraph.xyz/) and [cards-dev.twitter.com/validator](https://cards-dev.twitter.com/validator).
6. Run Lighthouse against production — target Performance ≥ 90, SEO 100, A11y ≥ 95.

---

## Deployment

### Vercel (recommended)

```bash
npx vercel link        # connect to an existing project
npx vercel --prod      # ship
```

Or push to GitHub and connect the repo in the Vercel dashboard — Next.js 16 is auto-detected, no `vercel.json` required.

### Custom domain — `tomiwaphilip.com`

1. In the Vercel project: **Settings → Domains → Add** `tomiwaphilip.com` and `www.tomiwaphilip.com`.
2. At your DNS provider, point the apex `@` to Vercel:
   - **A** record → `76.76.21.21`
3. Point `www` to Vercel:
   - **CNAME** record → `cname.vercel-dns.com`
4. Set `www` as the redirect target (or vice versa) so one canonical host stays.
5. Vercel issues an SSL certificate automatically once DNS propagates.

After DNS resolves, update `NEXT_PUBLIC_SITE_URL` (if you wire it) or confirm `src/app/sitemap.ts` and `src/app/layout.tsx` use the production origin.

---

## Roadmap

- v1.0 — this build: homepage, case studies, writing placeholders, easter eggs.
- v1.1 — open the lab: RAG eval harness, trust-graph visualization, shader studies.
- v1.2 — long-form essays graduate from "draft" to publish.

---

## License

Content © Tomiwa Philip. Code is for reference — feel free to learn from it, please don't redeploy it as-is.
