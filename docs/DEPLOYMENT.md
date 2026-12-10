# Deploying

This app needs a Node server for its dynamic routes, so it is not a static
upload. Four hosts are configured below; pick one and delete the rest.

## A note on "free"

Free tiers move around, so check the host's current pricing before relying on
these numbers.

| Host    | Genuinely free?   | Catch                                                                                                           |
| ------- | ----------------- | --------------------------------------------------------------------------------------------------------------- |
| Vercel  | Yes, Hobby        | **Non-commercial use only.** A revenue-generating site needs a paid plan. Best Next.js support by a distance    |
| Netlify | Yes               | 100 GB bandwidth and 300 build minutes/month; SSR runs as Netlify Functions                                     |
| Render  | Yes, with a catch | Free web services **sleep after ~15 minutes idle**, so the next visitor waits through a cold start              |
| Railway | **No**            | No ongoing free tier. New accounts get a one-time trial credit (around $5), then Hobby starts at about $5/month |

For a Next.js app with no budget, Vercel Hobby is the path of least resistance,
as long as the project is non-commercial. Railway is the better home once you
want a long-running container alongside a database — but it is not free.

## Vercel

No configuration needed. Connect the repo at vercel.com, or:

```bash
yarn dlx vercel
```

Set environment variables under Project Settings → Environment Variables.
`NEXT_PUBLIC_*` values are baked in at build time, so **changing one requires a
redeploy**, not just a restart.

There is deliberately no `vercel.json` in this repo: Vercel's own Next.js
detection does a better job than anything that could be pinned here.

## Railway

`railway.json` builds the committed `Dockerfile` and healthchecks `/api/health`.

```bash
yarn dlx @railway/cli up
```

Two things to get right:

- `NEXT_PUBLIC_*` values must be set as **build arguments**, because Next inlines
  them during `yarn build`. A runtime variable arrives too late.
- Server-only secrets go in Railway's runtime variables, never as build args —
  build args end up in the image's metadata.

Railway sets `$PORT` itself; the Dockerfile already honours it.

## Render

`render.yaml` defines a free Node web service. Create a Blueprint at
dashboard.render.com and point it at this repo.

`NEXT_PUBLIC_SITE_URL` is declared with `sync: false`, so Render will prompt for
it per environment rather than committing a value here.

Remember the free-tier sleep: if you need an always-warm instance, that is the
$7/month plan, or use the Docker setup on another host.

## Netlify

`netlify.toml` enables `@netlify/plugin-nextjs`, which Netlify installs
automatically once it sees Next in `package.json`. Static routes go to the CDN,
dynamic routes become functions.

```bash
yarn dlx netlify-cli deploy --build --prod
```

## Docker anywhere else

`next.config.ts` sets `output: "standalone"`, so the image carries a
self-contained server with only the `node_modules` it actually needs.

```bash
docker build -t my-app \
  --build-arg NEXT_PUBLIC_SITE_URL=https://example.com .

docker run -p 3000:3000 -e SESSION_SECRET=... my-app
```

The container listens on `$PORT` (default 3000) and binds `0.0.0.0`, which suits
Fly.io, Cloud Run and most container hosts. It runs as a non-root user.

One sharp edge: standalone output copies any `.env` or `.env.production` file
found at build time into the image, and `server.js` reads it as defaults. The
`.dockerignore` excludes those files for that reason — keep secrets in runtime
environment variables.
