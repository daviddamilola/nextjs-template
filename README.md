# Next.js template

A Next.js App Router application with the production details already handled:
environment variables validated at startup, security headers, error and loading
boundaries, a health endpoint, SEO routes, and a Docker image that actually works.

Click **Use this template** on GitHub, or:

```bash
gh repo create my-app --template daviddamilola/nextjs-template --private --clone
```

## Stack

| Concern    | Choice                                               |
| ---------- | ---------------------------------------------------- |
| Framework  | Next.js 16 (App Router, Turbopack, Cache Components) |
| UI         | React 19                                             |
| Styling    | Tailwind CSS 4                                       |
| Validation | Zod 4                                                |
| Tests      | Vitest 5 + Testing Library                           |
| Lint       | ESLint 10 + `eslint-config-next`                     |
| Runtime    | Node 24 LTS                                          |

## Getting started

```bash
yarn install
cp .env.example .env.local
yarn dev
```

The app runs at http://localhost:3000.

## Scripts

| Script               | What it does                       |
| -------------------- | ---------------------------------- |
| `yarn dev`           | Dev server (Turbopack)             |
| `yarn build`         | Production build                   |
| `yarn start`         | Serve the production build         |
| `yarn typecheck`     | `next typegen` then `tsc --noEmit` |
| `yarn lint`          | ESLint                             |
| `yarn format`        | Prettier write                     |
| `yarn test`          | Vitest once                        |
| `yarn test:coverage` | Vitest with a coverage report      |

`yarn typecheck` runs `next typegen` first on purpose: Next generates the route
types that `LayoutProps`, `PageProps` and typed `Link` hrefs depend on, and
`tsc` fails without them.

## Layout

```
src/
  app/
    layout.tsx        root layout, metadata, fonts
    page.tsx          home page
    error.tsx         route error boundary
    global-error.tsx  catches failures in the root layout itself
    not-found.tsx     404 UI
    loading.tsx       streaming fallback
    robots.ts         /robots.txt
    sitemap.ts        /sitemap.xml
    api/health/route.ts  readiness probe
  lib/
    env.client.ts     NEXT_PUBLIC_* vars, validated
    env.server.ts     server-only vars; throws if imported in the browser
  test/setup.ts
```

## Environment variables

Two modules, deliberately split:

- `src/lib/env.client.ts` — `NEXT_PUBLIC_*` only. These are **inlined into the
  browser bundle at build time**, so they are public, and changing one needs a
  rebuild rather than a restart.
- `src/lib/env.server.ts` — everything else. It throws if it is ever imported
  from client code, which is the cheapest guard against leaking a secret into
  the bundle.

Both parse with Zod at module load, so a missing value is a startup failure with
a readable message. Add new variables to the schema and to `.env.example` together.

## Things worth knowing about Next 16

This template targets Next 16, which changed a few things:

- **Turbopack is the default** for `yarn dev` and `yarn build`.
- **`middleware.ts` is now `proxy.ts`**, and the exported function is `proxy`.
  The edge runtime is not supported there; `proxy` always runs on Node.
- **Error boundaries receive `{ error: unknown, retry }`**, not
  `{ error, reset }`. Note that `src/app/error.tsx` exports a function named
  `ErrorBoundary` rather than `Error` — naming it `Error` shadows the global
  `Error` constructor and silently breaks `error instanceof Error`.
- **Cache Components are enabled.** Route segment configs like
  `export const dynamic = "force-dynamic"` are rejected; instead, data is
  uncached by default and you opt _into_ caching with `"use cache"`. That is why
  `api/health/route.ts` calls `connection()` and `sitemap.ts` uses `"use cache"`.

Version-matched docs ship inside the package at `node_modules/next/dist/docs/`.
Read those rather than guessing — several conventions changed in this major.

## Deploying

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md). Vercel needs no configuration;
Railway, Render, Netlify and plain Docker are all set up and documented.

## CI

`.github/workflows/ci.yml` runs typecheck, lint, test and build on every push to
`main` and every pull request. Dependabot opens grouped dependency PRs weekly.

## License

MIT — see [LICENSE](LICENSE).
