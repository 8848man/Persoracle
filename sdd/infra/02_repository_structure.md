# Repository Structure

## ADR

Technology stack decision: [`../architecture/decisions/ADR-0001-web-first-nextjs-nestjs-stack.md`](../architecture/decisions/ADR-0001-web-first-nextjs-nestjs-stack.md)

## Initial Monorepo Layout

```text
apps/
  web/                 # Next.js App Router frontend
  api/                 # NestJS HTTP API and workers
packages/
  contracts/           # OpenAPI-generated client types or shared DTO schemas
  ui/                  # Owned shared UI components and design tokens
  config/              # Shared TypeScript, lint, formatting config
prisma/
  schema.prisma
  migrations/
sdd/
policy-origin/
```

## Package Responsibilities

| Package | Owns | Must not own |
|---|---|---|
| `apps/web` | routes, layouts, screens, frontend state, API client usage | database access, AI provider calls |
| `apps/api` | controllers, services, repositories, workers, AI adapter | visual UI components |
| `packages/contracts` | generated/shared API contract types | business logic |
| `packages/ui` | design tokens and reusable UI components | API fetching logic |
| `packages/config` | shared lint/TypeScript/tooling config | product behavior |
| `prisma` | schema and migrations | API request handlers |

## Dependency Direction

```text
apps/web -> packages/ui
apps/web -> packages/contracts
apps/api -> packages/contracts
apps/api -> prisma
packages/ui -> no app package
packages/contracts -> no app package
```

No package may import from `apps/web` or `apps/api` unless it is part of that app.

## API Contract Flow

```text
NestJS DTO/OpenAPI
  -> OpenAPI document
  -> generated client/types in packages/contracts
  -> frontend TanStack Query hooks
```

The frontend should not hand-write API response shapes that already exist in the contract package.

## Worker Placement

Workers live inside `apps/api` for v1. Do not create a separate worker service until deployment scaling proves it is needed.

Worker responsibilities:

- validation-run execution;
- conversation compression;
- interview close summary;
- insight extraction;
- future Persona Graph analysis.

## Environment Boundary

`apps/web` may receive only public browser-safe environment variables. AI provider keys, database URLs, Redis URLs, and secret keys belong only to `apps/api` runtime configuration.
