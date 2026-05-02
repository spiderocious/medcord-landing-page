# Medcord — landing page

One-pager for **Medcord**, the Medcord hospital management platform. Routes the demo CTA to a Google Form.

## Stack

Next.js 14 (Pages Router · SSG) · React 18 · TypeScript · Tailwind v3 · Newsreader / Inter / JetBrains Mono via `@fontsource`. Surgical-paper aesthetic shared with the product.

## Run

```bash
pnpm install
pnpm dev          # http://localhost:3030
pnpm build && pnpm start
```

`pnpm typecheck` · `pnpm lint`

## Edit copy

All strings (tagline, modules, principles, demo URL) live in [`src/lib/site.ts`](src/lib/site.ts). Changing them updates the page, meta tags, and JSON-LD together.
