# Orbit v1.0 Docs & Launch Site

Launch site and documentation for [Orbit](https://github.com/l0cky12/grok-bot-clone): a native desktop agent with a local `agentd` daemon.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Zero-config Vercel deployment

## Pages

- `/` — landing page
- `/docs` — documentation overview
- `/docs/install` — Linux, macOS, Windows, and iPhone install
- `/docs/architecture` — shell, daemon, providers, companions
- `/docs/skills` — skills and durable memory
- `/docs/security` — keychain, approvals, and boundaries

## Develop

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

Import this repository into Vercel. The default Next.js settings are enough: install with `npm install`, build with `npm run build`.
