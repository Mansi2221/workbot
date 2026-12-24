# WorkBot

[![CI](https://github.com/Mansi2221/workbot/actions/workflows/ci.yml/badge.svg)](https://github.com/Mansi2221/workbot/actions/workflows/ci.yml)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

AI-powered workspace assistant. Automate tasks, track projects, and ship faster.

## Stack

- **Next.js 16** (App Router, Server Components)
- **TypeScript** with strict mode
- **Tailwind CSS 4** + **shadcn/ui**
- **Vercel** deployment

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command             | Description            |
| ------------------- | ---------------------- |
| `pnpm dev`          | Start dev server       |
| `pnpm build`        | Production build       |
| `pnpm lint`         | ESLint (zero warnings) |
| `pnpm format:check` | Prettier check         |
| `pnpm typecheck`    | TypeScript check       |
| `pnpm check`        | Run all checks + build |

## Project Structure

```
src/
├── app/           # App Router pages and API routes
│   ├── api/       # API endpoints (health check)
│   ├── settings/  # Settings page
│   └── layout.tsx # Root layout
├── components/    # App components
│   └── ui/        # shadcn/ui primitives
└── lib/           # Utilities and config
```

## License

MIT
