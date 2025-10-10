# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains the Auripod mobile-first PWA and shared backend infrastructure.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **State management**: Zustand

## Artifacts

### Auripod (`artifacts/auripod`)
- **Type**: React + Vite PWA (mobile-first)
- **Preview path**: `/`
- **Description**: Decentralized ephemeral audio PWA with dark cosmic aesthetic
- **Key features**:
  - Scroll-snapping vertical audio feed (TikTok-style, 100vh per post)
  - "Secrets Mode" toggle (Ghost icon) — switches theme from purple/pink to neon cyan, shows only blurred secret posts
  - Synesthesia Recording Modal — real-time generative audio visualization using Web Audio API + Canvas
  - Ephemeral post timer (posts self-delete after X hours)
  - PWA manifest + service worker for offline caching
- **State**: Zustand (`src/store/appStore.ts`)
- **Components**: `TopNav`, `BottomNav`, `Feed`, `FeedPost`, `RecordingModal`, `SplashScreen`, `WaveformLogo`
- **Design**: Dark cosmic (#03001C base), Orbitron font, purple/pink gradient accents, CSS glow effects

### API Server (`artifacts/api-server`)
- **Type**: Express API
- **Preview path**: `/api`

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally
- `pnpm --filter @workspace/auripod run dev` — run Auripod PWA locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
