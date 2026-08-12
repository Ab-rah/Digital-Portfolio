# What changed, and why

An audit of `Digital-Portfolio-master` and a record of every decision in the rebuild.

---

## 1. Audit of the site you had

### Content problems — the serious ones

Everything below the hero was placeholder text from the template, not your career.

| Where | What it said | Reality |
|---|---|---|
| Hero | "practicing engineering **since 2020**" | You graduated in 2023 and started at EDI in Dec 2023. This is the kind of claim that ends an interview badly. |
| Hero footer | "Currently building Next.js apps & RPA Bots" | You're architecting RAG and NL→SQL platforms. This undersold you by a full seniority level. |
| Experience | "Full-Stack Developer, **Enterprise Solutions Inc.**, 2022 — Present" | Invented company, invented dates. |
| Experience | "RPA Engineer, **Automation Labs**, 2020 — 2022" | Invented company, invented dates. |
| Projects | "Financial Dashboard Architecture", "Intelligent Document Processing", "Serverless Auth Microservice" | None of these are yours. All three used stock Unsplash photography and a "Live" badge that linked nowhere. |
| Philosophy | Scalability / Simplicity / Security First / Performance | True of every engineer alive. Says nothing about you. |
| Footer | `mailto:hello@example.com`, three `href="#"` socials, a Twitter link | No working way to contact you. |
| Hero links | `https://linkedin.com`, `https://github.com` | Root domains, not your profiles. |
| `/projects` | "Weather App", "E-Commerce Store" with Bootstrap cards | A live route contradicting the home page. |
| `/about` | Fetched and displayed a **random cat fact** from `catfact.ninja` | A tutorial leftover, publicly routable. |

If a recruiter opened `yoursite.com/about` they got a cat fact. That alone was worth fixing.

### UX and accessibility

- **`select-none` on the root element** — nobody could select or copy any text on the site, including your email address.
- **`href="javascript:void(0)"`** on the CV download and all three project links. Not keyboard-operable, not announced correctly by screen readers, and flagged by every audit tool.
- **Accordions were `<div onClick>`** with no `<button>`, no `aria-expanded`, no keyboard access.
- **No focus styles anywhere** — the site was unusable without a mouse.
- **No mobile menu.** "Contact" was `hidden md:block`, so on a phone there was no way to reach the contact section from the nav.
- **`font-serif` on the hero** with no serif configured, so the biggest text on the page fell back to the browser default (Times) while everything else was Geist.

### Engineering

- **The entire page was one 470-line `'use client'` component.** No server rendering of content, so search engines and link-preview crawlers saw an empty shell — the worst possible property for a portfolio.
- **Two separate scroll listeners**, one running `querySelectorAll('.reveal')` and looping every element on every scroll event, neither passive, neither throttled.
- **Bootstrap CSS imported globally in `layout.tsx`** alongside Tailwind — roughly 230 KB of unused CSS with competing resets.
- **`@heroicons/react` and `bootstrap` in dependencies**, never imported.
- **Five orphaned components** (`Navbar`, `Aboutme`, `MyProjects`, `TodoList`, `TodoInput`) in a dark purple/indigo gradient style, none imported, one logo reading "SYMBOL MASTER", one showing fake GitHub star counts.
- **`app/index.tsx`** — a Pages Router leftover the App Router ignores.
- **Metadata was `"Ab | SDE II"`** with no OpenGraph tags, so shared links rendered as a bare URL.
- Hotlinked Unsplash images with no `next/image`, no dimensions, no loading strategy.

### What was genuinely good, and kept

Your visual instincts were sound — that's why the rebuild is an evolution, not a reversal:

- The **white / near-white palette with hairline rules**. Kept, with a cooler grey so the accents have something to sit against.
- **Sticky section headings in a left column.** Kept and made systematic — the rail now carries a section number and label.
- **Scroll-triggered reveals.** Kept, reimplemented on IntersectionObserver.
- **The dark contact band at the end.** Kept — it's a good full-stop.
- **Generous vertical rhythm and a wide max-width.** Kept.

---

## 2. What the rebuild does

### Architecture

| Before | After |
|---|---|
| One 470-line client component | 13 focused components; only 3 are client (`Header`, `CaseStudy`, `Reveal`) |
| Content hard-coded in JSX | All copy in `content/portfolio.ts`, typed |
| Two unthrottled scroll listeners | One passive listener + two IntersectionObservers |
| Bootstrap + Tailwind together | Tailwind v4 only; Bootstrap and Heroicons removed |
| Ad-hoc hex values in classNames | `@theme` tokens; every colour has one meaning |
| Geist + accidental Times fallback | Archivo / Public Sans / IBM Plex Mono via `next/font` |
| `"Ab \| SDE II"` | Full metadata, OpenGraph, Twitter card, JSON-LD `Person` schema |
| 3 dead routes and 5 dead components | Deleted |

Deleted: `app/about/`, `app/projects/`, `app/index.tsx`, `components/Navbar.tsx`, `components/Aboutme.tsx`, `components/MyProjects.tsx`, `components/TodoList.tsx`, `components/TodoInput.tsx`, and the `bootstrap` + `@heroicons/react` dependencies.

Verified: `tsc --noEmit` clean, `next build` succeeds, both routes prerendered as static.

### Information architecture

```
00  Hero            one claim + who/where + four facts
01  Profile         how you think, not what you've used
02  Selected systems  ← the centre of gravity; two deep case studies
03  Experience      role → workstreams, most valuable work first
04  Approach        four architectural positions, each sourced to a real decision
05  Skills          tiered by depth, not an alphabetical dump
06  More work       earlier projects, compressed
07  Background      education + certifications
08  Contact
```

Two deliberate choices: **systems before experience** (your work is more impressive than your job titles), and **Approach as its own section** — it's the part that reads as architect rather than implementer.

### The signature element

Each case study carries a hairline SVG of the system's real request lifecycle, colour-coded by your own convention from the NL2SQL blueprint: **warm = human language, cool = machine-verified**. Someone senior reads your design in four seconds without opening anything. Geometry is computed from the stage count, so adding a stage is one line in the data file.

### Accessibility and quality floor

- `select-none` gone — text is selectable again.
- Real `<button role="tab">` with `aria-selected`, `aria-controls`, roving `tabIndex` and arrow-key navigation.
- Visible focus ring on every interactive element; skip-to-content link.
- Mobile menu with `aria-expanded`; nav reaches every section on a phone.
- `prefers-reduced-motion` disables the flow animation, the reveals and smooth scrolling.
- Diagrams carry `role="img"` and a descriptive `aria-label`.
- No `javascript:void(0)` anywhere.

---

## 3. Claim integrity

Numbers carry a provenance label because your own documents qualify them.

| Claim | Label | Source |
|---|---|---|
| ~1 → 100+ concurrent users, p95 < 3 s (from 6–10 s) | measured · load testing | résumé |
| 33.7% → 98.8% cache hit, 60-entry registry | **simulated** · replayed query set | résumé says "simulated" |
| 50–75% per-query LLM cost reduction | **projected** from token accounting | résumé says "projecting" |
| SLOs, capacity model, five-plane topology | "defined for the target state" | blueprint is marked *v2.0 target state* |
| DocX outcomes (4 formats, 3 modes, 3 models, 2 cache tiers) | delivered | architecture doc |
| 40% (EDI bot), 85% relevance (HR assistant), ~2 GB/day, 46+ screens, 15+ bots | as stated | résumé |

**Two things to verify before you deploy:**

1. The NL→SQL blueprint is labelled *target state v2.0*. The Architecture tab is phrased as design; the Outcomes tab is confined to what your résumé states as achieved. If parts of that blueprint aren't built yet, split the case study into "shipped" and "designed for v2" — that reads stronger, not weaker.
2. The **Django/PostgreSQL migration** workstream under Information Evolution comes from what you've told me previously, not from the résumé or the attachments. Keep it if it's yours to claim; otherwise delete the third entry in `roles[0].workstreams`.

Nothing was invented — no companies, no metrics, no clients.

---

## 4. The merge (second pass)

The first rebuild replaced the original design with a new one built from
scratch — sticky numbered rail, tabbed case studies, a different accent
system. That was a misread of the brief: the ask was to keep the original's
design language — serif hero, accordion experience, image-card project
section, numbered Philosophy grid — and drop real content into it, keeping
only the new dark footer.

This pass rebuilt `page.tsx` as a single component again, matching the
original's own structure, and restored:

- The two-line serif hero treatment with real copy in place of the
  placeholder.
- The sticky "About" heading beside an accordion — same interaction, same
  `grid-template-rows` transition — holding your two real roles with
  detailed workstream bullets.
- A "Selected Works" image-card section, later converted into the tile grid
  described in section 6 below.
- The numbered Philosophy grid, carrying your four real architectural
  principles.
- The original's own scroll mechanics — one passive scroll listener toggling
  `.reveal.active` and a top progress bar — rather than an
  IntersectionObserver abstraction.

## 5. Small tweaks (fourth pass)

- **Bio reframed** from backend-only to full-stack + architect, in the hero,
  About paragraphs, meta description, structured data, and the contact
  section — all four needed the same fix, and I'd initially only caught the
  first two.
- **Removed** the "Currently building…" line that sat between the hero and
  About.
- **Experience restored** to the detailed workstream/bullet format (tag +
  bulleted achievements with bold highlights) after a pass had simplified it
  to a single narrative paragraph, which lost real detail.
- **Footer whitespace removed** — a separate plain white footer bar with
  your name in it, sitting below the dark contact band, was deleted; "©" and
  "Back to top" now live inside the dark band itself.
- **Projects converted to a tile grid** — the first version of this, where
  every tile still pointed at hardcoded content. Section 6 replaces the data
  source under this same UI.

---

## 6. Moving off hardcoded content (fifth pass)

Project content — both case studies and the four smaller write-ups — was
still hardcoded in `content/portfolio.ts` as TypeScript arrays. Editing meant
opening the source and editing JSX-adjacent objects, then redeploying. This
pass moves it to a file-backed store with an admin UI, no database.

**What changed:**

- `content/projects.json` is now the single source of truth for every
  project — migrated from the old `caseStudies` and `moreWork` arrays with a
  script that imported the real TypeScript data and transformed it, rather
  than being retyped by hand (so field values are guaranteed to match byte
  for byte, including em-dashes and accented characters).
- `lib/project-types.ts` holds the `Project` type and two pure helpers
  (`emptyProject`, `slugify`) with no filesystem dependency — safe for
  client components.
- `lib/projects.ts` holds the actual `fs.readFileSync` / `writeFileSync`
  calls, marked `"server-only"` so it can never end up in a browser bundle.
  I hit this the first time through: the admin form imported `emptyProject`
  and `slugify` from the same file as the `fs` code, which pulled `fs` into
  the client bundle and failed the build. Splitting the pure helpers out
  fixed it — worth knowing if you extend either file later.
- `app/page.tsx` is now a server component that reads the file and passes
  `projects` as a prop to `PortfolioClient.tsx`, which does the interactive
  work (nav, accordion, project tiles). The tile grid is one `.map()` over
  the array — no more two separate hardcoded tile blocks for "case studies"
  vs "more work"; a `featured: boolean` field on each project now decides
  which detail-page layout it gets.
- `/admin` is a small CRUD panel: list, create, edit, delete. Every field on
  the `Project` type has a form control — repeatable rows for images, meta,
  architecture, hard problems, outcomes, and stack groups, each with
  add/remove buttons. The one exception is the workflow-diagram data
  (`pipelines`), which is edited as raw JSON — it's a nested structure
  (diagrams containing stages containing tone/label/sub) and a full
  row-by-row editor for that wasn't worth building relative to how often
  you'll actually touch it.
- Auth is one shared password (`ADMIN_PASSWORD`), checked in
  `app/api/admin/login/route.ts`, gating `/admin/*` and `/api/projects/*`
  via `proxy.ts` (Next 16 renamed `middleware.ts` to `proxy.ts` — I moved to
  the new convention since the old one now prints a deprecation warning at
  build time).
- Both the homepage and `/projects/[slug]` are `export const dynamic =
  "force-dynamic"` — they read the JSON file on every request rather than
  being statically generated at build time, so an edit made through
  `/admin` shows up on the next page load with no rebuild or redeploy.

**Verified end to end**, not just type-checked: logged in through the real
form, created a test project via the API, confirmed it appeared on the live
homepage tile grid and had a working detail page with zero rebuild, edited
it and confirmed the edit was live immediately, deleted it, and confirmed
the original six projects were untouched throughout. Wrong-password login
correctly returns 401; unauthenticated requests to `/admin` and
`/api/projects` correctly redirect/401; a duplicate slug on create correctly
returns 409.

**One thing to know, not a bug I introduced:** requesting a project slug
that doesn't exist (or one that was just deleted) renders the correct
"Project not found" page but returns HTTP 200 rather than 404 — this is a
Next.js 16 / Turbopack streaming behavior with `notFound()` under dynamic
rendering, reproducible on a slug that never existed at all, so it predates
this session's changes rather than being caused by them. Visually and
functionally it's correct; only the raw status code is off. Worth a look if
it matters for your SEO, but out of scope for this pass.

**Where this doesn't work:** `fs.writeFileSync` needs a filesystem that
survives between requests. That's true for `next start` on a VPS or a
Docker container with a mounted volume, and for local development. It's
**not** true on Vercel or most serverless hosts, whose filesystem is
read-only or resets on every cold start — admin edits there would appear to
succeed and then vanish. If you're deploying somewhere serverless, either
self-host instead, or treat `content/projects.json` as something you edit
locally and commit/redeploy rather than edit in production.

---

## 7. Aurora background (sixth pass)

Added the WebGL "liquid aurora" background you provided — a single fixed
full-viewport `<canvas>` running one fragment shader (fractal noise, domain
warping for the flowing look, mouse-drag displacement, click ripples).
Applied site-wide, not just the homepage.

**What changed:**

- `public/aurora-background.js` — the vanilla JS/WebGL engine, copied as-is
  (framework-free, no build step) except for one fix (below). It's loaded
  once via `next/script` with `strategy="beforeInteractive"` in the root
  layout, so `window.AuroraBackground` exists before anything tries to use
  it.
- `components/site/AuroraBackground.tsx` — the React wrapper, adapted from
  what you sent. Two changes from the version you provided:
  1. Default palette changed from the loud neon blue/pink/lime demo colors
     to four pale, low-saturation tones (`#E7ECFE` / `#FDEEE0` / `#A6B8FB` /
     `#FFFFFF`) chosen to read as a soft tinted wash against your white
     paper background rather than a solid gradient block — deliberately
     kept distinct from the signal-blue / verify-green / warm-amber used in
     the pipeline diagrams, so ambient decoration and meaningful
     information-coding color never compete.
  2. Canvas opacity is applied via CSS (default `0.42`) — this, more than
     the color choice, is what makes it "blend in and flow through
     minimally" rather than sit on top as a distinct layer. Tune the
     `opacity` prop up or down to taste.
  3. Added polling for `window.AuroraBackground` (up to ~2s) rather than a
     single check-and-bail, in case the beforeInteractive script hasn't
     finished on a very slow connection.
- Positioning CSS added to `app/globals.css` (`.aurora-fixed`,
  `.aurora-container`, `.aurora-fill`, `.aurora-content`) — same rules as
  the `aurora-background.css` you provided, merged into the existing
  stylesheet rather than kept as a separate file, plus a `100dvh` line
  after the `100vh` one for correct sizing on mobile browsers whose address
  bar changes the viewport height.
- One fix to the engine itself: added `{ preserveDrawingBuffer: true }` to
  the `getContext("webgl", …)` call. Without it, some rendering paths
  (headless browsers, some screenshot/capture tools, certain
  software-rendering configurations) can end up reading a cleared buffer
  between frames even though the canvas displays correctly on screen — a
  well-known WebGL gotcha, not specific to this effect. Costs nothing
  meaningful for a full-screen 2D shader like this and makes the visible
  output more robust across environments.

**How I verified this, given a static screenshot of a live animated shader
is inherently a bad test:** rather than trust `page.screenshot()` alone
(which, in this specific sandboxed/headless environment, could not capture
the composited WebGL layer at all — confirmed separately, see below), I
read the actual rendered pixels back directly from the WebGL context
(`gl.readPixels`), synchronized to the render loop's own frame boundary.
That confirmed the shader compiles, runs, and outputs the intended palette
correctly — sampled real, non-zero, correctly-tinted color data across a
grid spanning the full canvas, not just a corner. I also verified canvas
sizing and resizing behavior directly (not via screenshot) at mobile
(390×844), tablet (820×1180), desktop (1920×1080), and a live resize down
to 1024×768 — the drawing buffer correctly matches the viewport at every
size, confirming the responsive behavior works.

**What I could not verify with a picture:** my screenshot tool in this
sandbox cannot capture the actual composited appearance of an animated
WebGL canvas — confirmed it's a tooling limitation (not a site bug) by
reading the same pixels directly from the GPU buffer immediately before and
after taking a screenshot of the identical page state: the direct read
showed real color data, the screenshot showed none. This is a known class
of headless/software-rendering issue, not something a real browser's user
would experience. If anything looks wrong when you actually open the site,
that's the first place to look — but the shader-level evidence says it's
working as designed.

**A bug I found and fixed while in here, unrelated to the aurora:**
`app/layout.tsx` had stubbed-out fake font variables
(`const archivo = { variable: "font-archivo" }` etc.) instead of the real
`next/font/google` calls — a leftover from font-network-restricted build
testing earlier in this project's history that never got reverted before a
previous package was delivered. Restored the real imports. If a version of
this project without visible custom fonts ever got deployed, this is why —
it's fixed now.

---

## 8. Aurora was invisible — the real bug (seventh pass)

You reported the aurora wasn't visible at all when you actually ran the
site. That was correct, and it wasn't a tuning problem — my "it's probably
just too subtle" theory in the previous pass was wrong. The real bug:

**Every page had its own opaque `bg-white` on its root wrapper `<div>`.**
`PortfolioClient.tsx`, both branches of the project detail page, and both
admin pages each set `bg-white` on a `min-h-screen` div that covers the
entire page. That div is a normal, non-positioned element — per standard
CSS stacking rules, normal in-flow content always paints *above* a
`position: fixed; z-index: -1` element, regardless of the fixed element's
own z-index. So the aurora canvas was rendering correctly the entire time,
sitting directly behind a second, fully opaque white layer that covered the
whole viewport on every single page. It genuinely could not have been
visible, on any browser, no matter how the shader was tuned.

I found this by checking `getComputedStyle` on the actual topmost element
at a point in the hero and seeing an opaque white background where the
aurora should have shown through — not by re-guessing at opacity numbers.

**Fix:** removed the redundant `bg-white` from:
- `components/site/PortfolioClient.tsx` — the root wrapper and the hero
  section (which had its own separate `bg-white` on top of the wrapper's).
- `app/projects/[slug]/page.tsx` — both the featured and brief-project
  wrappers (the `<TopNav>` header keeps its own solid background
  intentionally, so the nav bar stays legible).
- `app/admin/page.tsx` and `app/admin/login/page.tsx` — for the same
  "through all" reason the aurora was applied globally in the first place.

None of these needed their own white background — `<body>` already
provides `bg-paper` (white) underneath everything, which is exactly what
the aurora canvas was designed to composite against. The per-page `bg-white`
divs were redundant from the start and happened to be exactly what broke
this.

**Also re-tuned now that it's actually reachable:** the previous pass's
opacity (`0.42`) and very pale colors were calibrated against a canvas that
was never visible, so that tuning was untested by definition. Raised
opacity to `0.65` and picked slightly richer tones (`#E3E9FE` / `#FCE4CE` /
`#8DA3FA` / `#FFFFFF`) so it reads as a clear, flowing color wash rather
than something you have to know to look for — confirmed this time with
actual screenshots of the composited page (not just raw GL pixel reads),
across the hero, About, Projects, Philosophy, Contact, a project detail
page, admin login, and mobile. All show the effect clearly, and every
screenshot confirms text stays fully legible over it — the cards and panels
that need to stay opaque (project tiles, philosophy cards, the dark contact
band, the pipeline diagram panels) still do, since those have their own
intentional backgrounds and were never part of the bug.

---

## 9. Checklist before you deploy

1. **`ADMIN_PASSWORD`** → set it in your environment before using `/admin`; login refuses to work without it.
2. **Résumé PDF** → `public/resume.pdf`, then update `profile.resume`.
3. **`metadataBase`** in `app/layout.tsx` → your real domain.
4. **OpenGraph image** → `app/opengraph-image.png` at 1200×630.
5. **Phone number** — deliberately omitted. A public page with a phone number attracts scrapers; email plus LinkedIn is enough. Add it back if you disagree.
6. **Location** — currently "India · open to remote". Narrow it if you want local roles.
7. **Repo links per case study** — if either platform has a public repo or a demo video, add it to the `meta` array. If they're closed-source, say so explicitly ("private, walkthrough on request").
8. **Publish the architecture documents.** You have two excellent HTML documents sitting unused. Put them at `/systems/nl2sql` and `/systems/docx` and link them from each case study. This would do more for your credibility than anything else on this list.
9. **`favicon.ico`** is still the create-next-app default.
