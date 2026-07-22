# Infrastructure and Validation

## Initial Technology Stack

Decided by [`../architecture/decisions/ADR-0001-web-first-nextjs-nestjs-stack.md`](../architecture/decisions/ADR-0001-web-first-nextjs-nestjs-stack.md):

| Concern | Decision |
|---|---|
| Frontend | Next.js App Router + React + TypeScript |
| Styling | Tailwind CSS + owned UI components |
| Backend | NestJS modular monolith |
| API | REST + OpenAPI |
| Database | PostgreSQL |
| ORM | Prisma |
| Queue | Redis + BullMQ |
| AI integration | Provider adapter module |

Still undecided:

- exact hosting provider;
- authentication provider;
- AI model/provider;
- observability stack;
- payment provider.

Each may require a future ADR if it is expensive to reverse, spans multiple areas, or affects product behavior.

## Validation Levels

| Level | Trigger | Example checks |
|---|---|---|
| L1 Syntax | Every change | typecheck, lint, import/build |
| L2 Contract | API/schema changes | request/response and persisted fields match specs |
| L3 Behavioral | AI/domain logic changes | Persona stability, opinion-change rules, insight extraction behavior |
| L4 Integration | Cross-layer changes | frontend consumes backend API correctly |
| L5 Product | User-visible changes | project creation, validation, interview, insight flows work end-to-end |

## First Validation Targets

- Project Summary generation produces required fields.
- Persona recommendation returns 3-5 distinct Personas.
- Persona Validation cites Project Summary facts.
- Interview starts only from validation result unless preview.
- Closing interview generates summary and insight candidates.
- Responsive frontend checks cover mobile, tablet, and desktop widths.
- Validation jobs run through queue/worker path rather than blocking long HTTP requests.
