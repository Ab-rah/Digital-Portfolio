# Abdhul Rahim — Developer Portfolio

A personal portfolio and project case-study site with a built-in admin panel, so project content can be edited without touching code or redeploying. Content lives in a single JSON file — no database.

![Digital Portfolio home page](docs/screenshot.png)

[Project guide and source map](./project.md)

## Portfolio content and implementation

[Project records](content/projects.json) describe six portfolio entries. The site renders descriptions, diagrams, outcomes and links from those records. The pitch extraction entry is a project account. This repository contains the presentation layer and does not include the audio model or training pipeline.

## Implementation notes

An edit can change its own URL. The upsert looks up the previous slug before writing the new one, which avoids adding a second entry merely because the slug changed. The entire JSON catalogue is written together, so simultaneous editors need coordination.

[Inspect projects.ts](./lib/projects.ts)

## Features

- **Case-study project pages** — featured projects get a full layout (workflow diagram, architecture notes, challenges, outcomes); others get a lighter write-up, driven by one typed `Project` shape.
- **Admin panel** (`/admin`) — create, edit and delete projects through a form; changes write to `content/projects.json` and appear on the next page load.
- **Single-password admin auth** — one shared password from the environment, httpOnly cookie, route gating in `proxy.ts`. No user database, by design for a one-person site.
- **Ambient WebGL background** — a framework-free aurora effect on a fixed canvas, with `prefers-reduced-motion` support and a static-gradient fallback.
- **Typed content model** — `lib/project-types.ts` defines every field the admin form edits; filesystem access is isolated in a server-only module.

## Architecture

![Digital-Portfolio — Architecture](docs/diagrams/readme-1.png)

[Open full-size diagram](docs/diagrams/readme-1.png) · [Mermaid source](docs/diagrams/readme-1.mmd)

## Workflow and verification

![Digital-Portfolio — Workflow and verification](docs/diagrams/readme-2.png)

[Open full-size diagram](docs/diagrams/readme-2.png) · [Mermaid source](docs/diagrams/readme-2.mmd)

**Suggested check** — Edit a disposable project in a writable development copy. Reload the public route and verify the edit survives a restart. Check storage persistence before deploying to an ephemeral host.

## Tech stack

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Lucide icons · WebGL (custom, no library)

## Getting started

```bash
npm install
# create .env.local with: ADMIN_PASSWORD=<your-password>
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Project structure

```
content/     projects.json (the data store) · portfolio.ts (profile copy)
lib/         project-types.ts (types + helpers) · projects.ts (server-only file I/O)
app/         pages, project detail routes, admin routes, API routes
components/  site/ (homepage, contact, background) · admin/ (project form)
proxy.ts     gates /admin/* and /api/projects/*
```

## Key decisions & limitations

- **File-backed content over a database**: simplest thing that makes the site editable; the trade-off is it needs a persistent, writable filesystem (VPS/Docker volume/local). On serverless hosts with ephemeral filesystems, admin edits will not persist.
- **One password, one admin**: matches a personal portfolio; not a multi-user CMS. Use a unique password.
- Before deploying: set `ADMIN_PASSWORD`, replace the placeholder `metadataBase` domain in `app/layout.tsx`, and add an OpenGraph image.


---

## Detailed documentation

# Abdhul Rahim Sheikh M — portfolio

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4.

The design merges the original portfolio's visual language (serif hero,
accordion experience, image-card project section, numbered Philosophy grid)
with real content. Project content is no longer hardcoded — it lives in a
JSON file, editable through a built-in admin panel. No database.

## Run it

```bash
npm install
cp .env.example .env.local   # then set ADMIN_PASSWORD in .env.local
npm run dev                   # http://localhost:3000
npm run build                 # production build
npm start
```

## Editing project content

Two ways:

1. **Admin panel** — go to `/admin`, sign in with `ADMIN_PASSWORD`. List,
   create, edit, and delete projects through a form. Changes write to
   `content/projects.json` and appear on the site on the next page load —
   no rebuild needed.
2. **Directly** — edit `content/projects.json` by hand. It's a plain array,
   documented by the `Project` type in `lib/project-types.ts`.

**Where this works:** writing to `content/projects.json` requires a
filesystem that persists between requests — `next start` on a VPS, a Docker
container with a mounted volume, or local development. It will **not**
persist on Vercel or most serverless hosts (read-only or ephemeral
filesystem) — admin edits there would appear to save, then vanish on the
next cold start. See `MIGRATION.md` for more.

## How it's organised

```
content/
  projects.json         all project content — the data store
  portfolio.ts           everything else: profile, hero copy, experience,
                          philosophy, skills, contact
lib/
  project-types.ts        Project type + pure helpers (emptyProject, slugify)
                           — safe to import from client components
  projects.ts              readProjects/writeProjects/upsertProject/etc —
                           touches the filesystem, server-only
app/
  page.tsx                 server component: reads projects, renders
                            PortfolioClient
  projects/[slug]/page.tsx  project detail page — full case-study layout
                            or a lighter write-up, based on `featured`
  admin/
    login/page.tsx          password form
    page.tsx                 project list (view/edit/delete)
    new/page.tsx              create form
    [slug]/page.tsx           edit form
  api/
    admin/login, logout       sets/clears the auth cookie
    projects, projects/[slug] CRUD for project content
proxy.ts                  gates /admin/* and /api/projects/* behind the
                           admin cookie (Next 16's middleware convention)
components/
  site/PortfolioClient.tsx  the interactive homepage (nav, hero, accordion,
                            project tiles, philosophy) — receives projects
                            as a prop
  site/PipelineStrip.tsx     the SVG workflow diagram
  site/Contact.tsx           dark contact band + footer
  admin/ProjectForm.tsx      the create/edit form — every Project field,
                             with add/remove rows for the repeatable
                             sections
  admin/DeleteButton.tsx,
  admin/LogoutButton.tsx     small client-side actions
```

## The Project shape

Defined in `lib/project-types.ts`. Every field the admin form edits:

| Field | What it's for |
|---|---|
| `slug` | URL: `/projects/<slug>` |
| `featured` | `true` → full case-study layout (workflow diagram, architecture, outcomes). `false` → shorter write-up |
| `kicker` | Small label above the title — "System 01", "Earlier project" |
| `title`, `oneLine`, `content` | Title, short description (tile + subtitle), long description |
| `images` | `{ src, alt }[]` — reference a path already in `/public` or a full URL. No upload; add the file yourself first |
| `githubLink`, `liveLink` | Optional links shown on the detail page |
| `meta` | `{ key, value }[]` — small facts near the title (Role, Ownership, …) |
| `pipelines` | Workflow diagram data — edited as raw JSON in the admin form (the one field without a row editor) |
| `architecture`, `challenges` | `{ term, body }[]` — shown only for featured projects |
| `outcomes` | `{ value, label, proof }[]` — `proof` should say measured / simulated / projected / delivered |
| `outcomeNote` | Optional caption below the outcomes grid |
| `stack` | `{ title, items: string[] }[]` — grouped tech tags |
| `tags` | Flat tag list — shown as chips on the homepage tile |

## Admin auth

A single shared password (`ADMIN_PASSWORD` in the environment), checked in
`app/api/admin/login/route.ts`, sets an httpOnly cookie. `proxy.ts` checks
that cookie on every `/admin/*` page and `/api/projects/*` request. There's
no user database — it's one password for one admin, which matches a personal
portfolio. Don't reuse a password you use elsewhere.

## Before deploying

1. Set `ADMIN_PASSWORD` in your environment (required — login refuses to
   work without it).
2. Put your résumé PDF in `public/` and update `profile.resume` in
   `content/portfolio.ts`.
3. Replace `metadataBase` in `app/layout.tsx` with your real domain.
4. Add an OpenGraph image at `app/opengraph-image.png` (1200×630).
5. Confirm your host has a persistent, writable filesystem if you plan to
   use the admin panel in production (see above).

## Aurora background

A single fixed, full-viewport WebGL canvas runs behind the entire site — a
soft, slowly flowing noise field (not a static gradient), tuned to a pale
palette so it reads as ambient texture on the white background rather than
a decoration competing with the content.

- `public/aurora-background.js` — the effect itself, framework-free WebGL.
- `components/site/AuroraBackground.tsx` — mounts it, with defaults chosen
  for this site (pale palette, low opacity, slow/gentle motion).
- Loaded once in `app/layout.tsx` via `next/script`, applies site-wide.

To change the feel, edit the defaults in `AuroraBackground.tsx`:

| Prop | Default | Effect |
|---|---|---|
| `colors` | pale periwinkle/peach/soft-blue/white | The 4-stop palette |
| `opacity` | `0.65` | How strongly it shows through — this is the main "how much" control |
| `mouseStrength` | `0.22` | How much the pointer drags the field (desktop only; auto-disabled on touch) |
| `speed` | `0.15` | Ambient flow speed |
| `rippleStrength` | `0.012` | Click/tap ripple amplitude |

Respects `prefers-reduced-motion` (renders one static frame instead of
animating) and falls back to a static gradient if WebGL isn't available.

**If you add new pages or sections:** don't give the root wrapper element an
opaque `background-color` (no `bg-white`, `bg-paper`, etc. on the outermost
div) — that will sit on top of the fixed aurora canvas and hide it
completely, the way it did on every page until this got fixed. `<body>`
already provides the white base; individual cards/panels that need to stay
solid (like the project tiles or the dark contact band) are fine to keep
their own background — it's specifically the full-page wrapper that must
stay transparent.

## Design tokens

Defined in `app/globals.css` under `@theme`. Type: Fraunces (serif hero),
Archivo (diagram labels), Public Sans (body), IBM Plex Mono (tags, diagram
text), all self-hosted through `next/font`.

## What changed, and why

See `MIGRATION.md` for the full history: the original template's audit, the
design merge, and this session's move from hardcoded content to a file-backed,
admin-editable store.
