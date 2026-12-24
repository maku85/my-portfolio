# my-portfolio

Source of [maurocunsolo.xyz](https://www.maurocunsolo.xyz), my personal site:
projects, open source npm libraries, games and work experience, in Italian and
English.

## Stack

Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, next-intl,
Framer Motion. Biome for linting and formatting.

## Run it locally

You need Node.js 22 and pnpm.

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open <http://localhost:3000>. Italian is at `/`, English at `/en`.

| Variable                      | Required | Value                                                     |
| ----------------------------- | -------- | --------------------------------------------------------- |
| `NEXT_PUBLIC_CF_BEACON_TOKEN` | no       | Cloudflare Web Analytics token; without it, no analytics  |
| `NEXT_PUBLIC_PRISMFALL_URL`   | no       | HTTPS address of the Prismfall build, in place of the default one |

| Command       | What it does                |
| ------------- | --------------------------- |
| `pnpm dev`    | Development server          |
| `pnpm build`  | Production build            |
| `pnpm start`  | Serve the build             |
| `pnpm lint`   | Biome checks                |
| `pnpm format` | Format the code with Biome  |

## Where the contents are

| What                   | Where                                        |
| ---------------------- | -------------------------------------------- |
| Projects               | `src/data/projects.ts`, images in `public/projects/` |
| npm libraries          | `src/data/libraries.ts`                      |
| Games                  | `src/data/games.ts`, images in `public/games/` |
| Experience and skills  | `src/data/experiences.ts`, `src/data/skills.ts` |
| Social links           | `src/data/socials.ts`                        |
| Interface texts        | `messages/it.json` and `messages/en.json`, kept with the same keys |
| Home page cards        | `src/components/cards/index.tsx`             |
