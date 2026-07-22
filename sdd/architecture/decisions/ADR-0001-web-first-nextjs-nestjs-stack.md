# ADR-0001 - Web-First Next.js Frontend and NestJS Backend Stack

## Status

Accepted

## Date

2026-07-21

## Affects Specs

- `sdd/frontend/01_frontend_architecture.md`
- `sdd/frontend/03_technology_and_responsive_ui.md`
- `sdd/backend/01_backend_architecture.md`
- `sdd/backend/04_backend_technology_stack.md`
- `sdd/infra/01_infra_and_validation.md`

## Context

Persoracle is web-first but must remain usable on mobile browsers. The product has form-heavy project creation, Persona recommendation, validation result review, interview-style messaging, and insight dashboards.

The backend must support structured AI context packets, multi-Persona validation jobs, interview state, summary/insight persistence, and future Persona Graph expansion.

This decision is architectural because it shapes frontend routing, backend module boundaries, API contracts, data access, validation workflow, deployment, and hiring/maintenance assumptions.

Official documentation reviewed on 2026-07-21:

- Next.js App Router documentation describes file-system routing and React Server Components/Suspense/Server Functions support.
- Tailwind CSS responsive design documentation describes mobile-first breakpoints and responsive utility variants.
- NestJS documentation describes a TypeScript server framework for efficient, scalable Node.js applications with Express or Fastify underneath.
- Prisma documentation describes Prisma ORM as a TypeScript-friendly ORM for PostgreSQL and other databases.
- BullMQ documentation describes Redis-backed queues for jobs processed by workers.

## Decision

Use this initial stack:

| Layer | Choice |
|---|---|
| Frontend app | Next.js App Router + React + TypeScript |
| Styling | Tailwind CSS with semantic design tokens |
| UI primitives | shadcn/ui-style owned components built on accessible primitives; copied into the codebase, not treated as opaque vendor UI |
| Client server-state | TanStack Query for interactive client components that call backend APIs |
| Backend app | NestJS modular monolith in TypeScript |
| API style | REST + OpenAPI contract for v1 |
| Database | PostgreSQL |
| ORM | Prisma ORM |
| Background jobs | Redis + BullMQ |
| AI integration | Provider adapter module that receives structured context packets |

## Rationale

Next.js is the best fit for a web-first product that still needs app-like interactivity: Project Summary and insight pages benefit from server rendering, while Persona editing, validation progress, and interview messaging can be client components.

Tailwind supports mobile-first responsive implementation directly in the component markup, which matches the requirement that the web app remain usable on mobile browsers without building a separate native app.

NestJS is a stronger backend fit than a thin Next.js-only backend because Persoracle has durable domain modules, background AI jobs, and future API consumers. It keeps the backend modular while staying in TypeScript with the frontend.

PostgreSQL fits the relational core: projects, personas, validation runs, interviews, and insights all have clear relationships. JSONB can hold flexible Persona and AI output payloads while typed columns preserve queryable lifecycle state.

BullMQ is selected because multi-Persona validation is naturally asynchronous and should support retries, progress tracking, and worker isolation from request/response latency.

REST + OpenAPI is preferred over tRPC for v1 because future mobile clients, Hypora integration, and external consumers benefit from a language-neutral API contract.

## Alternatives Considered

| Alternative | Rejected because |
|---|---|
| Next.js full-stack only | Simpler for MVP, but background AI workflows and future API boundaries would become cramped quickly |
| Vite SPA frontend | Good client app foundation, but gives up Next.js routing/server-rendering advantages for project and insight pages |
| React Native first | Conflicts with the web-first requirement and raises cost before mobile-native demand is proven |
| FastAPI backend | Strong Python ecosystem, but this app's needs are API orchestration and TypeScript contract coherence rather than Python-native ML workloads |
| tRPC API | Excellent TypeScript DX, but less appropriate for future non-TypeScript clients and integration boundaries |
| MongoDB primary database | Flexible documents are useful, but Persoracle has enough relational structure that PostgreSQL plus JSONB is a better default |

## Consequences

- The repo should be organized as a TypeScript-first web/backend monorepo when implementation begins.
- Backend APIs must be contract-first enough for the frontend to consume predictably.
- AI calls must be isolated behind provider adapters, not scattered through controllers or UI.
- Long-running validation work should be queued rather than handled only inside HTTP request lifetimes.
- Mobile support means responsive web, not native mobile, until a later ADR changes that boundary.
