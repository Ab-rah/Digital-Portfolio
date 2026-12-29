# Digital-Portfolio · Project guide

A personal portfolio and project case-study site with a built-in admin panel, so project content can be edited without touching code or redeploying. Content lives in a single JSON file — no database.

[Open the README](./README.md)

## How the pieces fit together

The admin and public routes share the project catalogue. A successful edit requires both a writable JSON file and a public read path that sees the new version. If a project disappears, check its slug, the stored record and the route cache in that order.

## Workflow and verification

Open a project link. Resolve the project from JSON.

| Decision | Yes | No |
| --- | --- | --- |
| Matching slug? | Render its case study | Display the missing page |

### Suggested check

Edit a disposable project in a writable development copy. Reload the public route and verify the edit survives a restart. Check storage persistence before deploying to an ephemeral host.

## Package scripts

Use the package directory shown for each script.

- [package.json](./package.json) — `dev`, `build`, `start`, `lint`

## Configuration references

These names occur in source. Some have defaults or apply only to optional integrations. Keep secret values outside version control.

`ADMIN_PASSWORD`, `NODE_ENV`

## Route declarations

Paths are local to the declaring module. Check router prefixes and deployment base paths before calling an endpoint.

| Source | Route |
| --- | --- |
| [app/about/page.tsx](./app/about/page.tsx) | `/about` |
| [app/admin/\[slug\]/page.tsx](./app/admin/%5Bslug%5D/page.tsx) | `/admin/[slug]` |
| [app/admin/login/page.tsx](./app/admin/login/page.tsx) | `/admin/login` |
| [app/admin/new/page.tsx](./app/admin/new/page.tsx) | `/admin/new` |
| [app/admin/page.tsx](./app/admin/page.tsx) | `/admin` |
| [app/api/admin/login/route.ts](./app/api/admin/login/route.ts) | `/api/admin/login` |
| [app/api/admin/logout/route.ts](./app/api/admin/logout/route.ts) | `/api/admin/logout` |
| [app/api/projects/\[slug\]/route.ts](./app/api/projects/%5Bslug%5D/route.ts) | `/api/projects/[slug]` |
| [app/api/projects/route.ts](./app/api/projects/route.ts) | `/api/projects` |
| [app/page.tsx](./app/page.tsx) | `/` |
| [app/projects/\[slug\]/page.tsx](./app/projects/%5Bslug%5D/page.tsx) | `/projects/[slug]` |
| [app/projects/page.tsx](./app/projects/page.tsx) | `/projects` |

## Source map

| Directory | Files |
| --- | --- |
| `.` | [MIGRATION.md](./MIGRATION.md) · [next.config.ts](./next.config.ts) · [package.json](./package.json) · [proxy.ts](./proxy.ts) |
| `app/about` | [loading.tsx](./app/about/loading.tsx) · [page.tsx](./app/about/page.tsx) |
| `app/admin/[slug]` | [page.tsx](./app/admin/%5Bslug%5D/page.tsx) |
| `app/admin/login` | [page.tsx](./app/admin/login/page.tsx) |
| `app/admin/new` | [page.tsx](./app/admin/new/page.tsx) |
| `app/admin` | [page.tsx](./app/admin/page.tsx) |
| `app/api/admin/login` | [route.ts](./app/api/admin/login/route.ts) |
| `app/api/admin/logout` | [route.ts](./app/api/admin/logout/route.ts) |
| `app/api/projects/[slug]` | [route.ts](./app/api/projects/%5Bslug%5D/route.ts) |
| `app/api/projects` | [route.ts](./app/api/projects/route.ts) |
| `app` | [index.tsx](./app/index.tsx) · [layout.tsx](./app/layout.tsx) · [loading.tsx](./app/loading.tsx) · [not-found.tsx](./app/not-found.tsx) · [page.tsx](./app/page.tsx) |
| `app/projects/[slug]` | [page.tsx](./app/projects/%5Bslug%5D/page.tsx) |
| `app/projects` | [page.tsx](./app/projects/page.tsx) |
| `components` | [Aboutme.tsx](./components/Aboutme.tsx) · [MyProjects.tsx](./components/MyProjects.tsx) · [Navbar.tsx](./components/Navbar.tsx) · [TodoInput.tsx](./components/TodoInput.tsx) · [TodoList.tsx](./components/TodoList.tsx) |
| `components/admin` | [DeleteButton.tsx](./components/admin/DeleteButton.tsx) · [LogoutButton.tsx](./components/admin/LogoutButton.tsx) · [ProjectForm.tsx](./components/admin/ProjectForm.tsx) |
| `components/site` | [AuroraBackground.tsx](./components/site/AuroraBackground.tsx) · [Contact.tsx](./components/site/Contact.tsx) · [PipelineStrip.tsx](./components/site/PipelineStrip.tsx) · [PortfolioClient.tsx](./components/site/PortfolioClient.tsx) |
| `content` | [portfolio.ts](./content/portfolio.ts) |
| `public` | [aurora-background.js](./public/aurora-background.js) |
