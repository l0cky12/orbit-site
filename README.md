# Orbit site

The website and documentation for [Orbit](https://github.com/l0cky12/grok-bot-clone), a Linux desktop app for AI Bots that run on your own computer.

The site uses the Next.js App Router, TypeScript, and Tailwind CSS. Every page is static.

## Pages

| Route | Content |
|---|---|
| `/` | Landing page |
| `/docs` | Documentation overview |
| `/docs/install` | Packages for each platform, first chat, and providers |
| `/docs/architecture` | Desktop app, `agentd`, providers, connectors, and routines |
| `/docs/skills` | Memory and skills |
| `/docs/security` | Keys, approvals, the sandbox, and their limits |

The Orbit repository is the source of truth for these pages. When its README, `docs/`, or releases change, update the pages here.

## Develop

You need Node.js 20.19 or later in the 20 series, 22.13 or later in the 22 series, or 24 and later.

```sh
npm install
npm run dev
```

## Check

```sh
npm run typecheck
npm run lint
npm run build
```

## Deploy

Import this repository into Vercel. It needs no settings and no environment variables.

Canonical links, the sitemap, and the share image use the production domain that Vercel sets in `VERCEL_PROJECT_PRODUCTION_URL`. The fallback for other hosts is in `src/lib/metadata.ts`.
