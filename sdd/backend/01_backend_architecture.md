# Backend Architecture

## Technology Decision

The backend uses a NestJS modular monolith in TypeScript with REST/OpenAPI, PostgreSQL, Prisma ORM, Redis/BullMQ workers, and an AI provider adapter. See [`04_backend_technology_stack.md`](./04_backend_technology_stack.md) and [`../architecture/decisions/ADR-0001-web-first-nextjs-nestjs-stack.md`](../architecture/decisions/ADR-0001-web-first-nextjs-nestjs-stack.md).

## Initial Module Layout

```text
backend/
  src/
    projects/
      projects.controller.ts
      projects.service.ts
      projects.repository.ts
    personas/
      personas.controller.ts
      personas.service.ts
      personas.repository.ts
    validations/
      validations.controller.ts
      validations.service.ts
      validations.worker.ts
    interviews/
      interviews.controller.ts
      interviews.service.ts
      interviews.repository.ts
      conversation-compression.worker.ts
    insights/
      insights.controller.ts
      insights.service.ts
      insight-extraction.worker.ts
    ai/
      ai.service.ts
      ai-provider.adapter.ts
      context-packets/
    policy/
      policy-version.service.ts
```

## Responsibilities

| Module | Responsibility |
|---|---|
| projects | Project creation and Project Summary storage |
| personas | Persona Library, Project Persona patches, Custom Personas |
| validations | Validation runs and Persona Feedback |
| interviews | Interview sessions, messages, summaries, Persona State |
| insights | Insight extraction and project insight storage |
| ai | AI context packet construction and model calls |
| policy | Runtime access to policy-origin version metadata, if needed |

## Layering Rules

- API handlers validate input and delegate to services.
- Services own business rules and call repositories.
- AI module receives structured packets only.
- Persona module owns Persona object persistence, not interview behavior.
- Interview module owns session state, not Persona schema.
- Workers call services, not controllers.
- Controllers must not call AI provider SDKs directly.
- Repositories must not construct AI context packets.
- OpenAPI contract changes must update `02_api_contract.md` in the same task.
