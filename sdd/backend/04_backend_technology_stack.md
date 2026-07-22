# Backend Technology Stack

## ADR

Canonical technology decision: [`../architecture/decisions/ADR-0001-web-first-nextjs-nestjs-stack.md`](../architecture/decisions/ADR-0001-web-first-nextjs-nestjs-stack.md)

## Backend Stack

| Concern | Choice | Rule |
|---|---|---|
| Runtime | Node.js | Keep backend aligned with TypeScript frontend ecosystem |
| Framework | NestJS | Use modular monolith structure with controllers, services, repositories, and workers |
| API | REST + OpenAPI | Public app contract is language-neutral and future mobile/Hypora friendly |
| Database | PostgreSQL | Use relational modeling for projects/personas/validations/interviews/insights |
| ORM | Prisma ORM | Use schema-managed migrations and typed data access |
| Queue | Redis + BullMQ | Use for multi-Persona validation, compression, insight extraction, and retries |
| AI integration | Provider adapter | No controller or UI code calls model providers directly |

## Modular Monolith Boundary

Persoracle should start as a modular monolith, not microservices.

Modules:

- ProjectsModule
- PersonasModule
- ValidationsModule
- InterviewsModule
- InsightsModule
- AiModule
- PolicyModule

Each module owns its service and repository boundary. Cross-module calls go through services, not direct repository imports.

## Request/Worker Split

Use HTTP requests for:

- project creation;
- summary generation request;
- Persona selection/edit;
- interview message send;
- reading validation/interview/insight state.

Use BullMQ workers for:

- multi-Persona validation runs;
- long-running Project Summary generation when source input is large;
- conversation compression;
- interview close summary;
- insight extraction;
- future Persona Graph promotion analysis.

## AI Provider Adapter

The AI module exposes use-case methods:

- generateProjectSummary
- recommendPersonas
- runPersonaValidation
- replyAsPersona
- compressConversation
- extractInsights

Provider-specific SDK calls live behind the adapter. Domain modules pass structured packets from `sdd/ai/01_ai_context_contract.md`.

## Data Rules

- Use typed relational columns for lifecycle state, ownership, and timestamps.
- Use JSONB for Persona object snapshots, feedback payloads, state, and evidence arrays where the structure may evolve.
- Store Persona version references with validation and interview outputs.
- Do not persist raw full chat transcripts by default.

## API Rules

- Controllers validate input and delegate.
- Services enforce domain and policy rules.
- Repositories own database access.
- Workers call services, not controllers.
- OpenAPI schema must match `sdd/backend/02_api_contract.md`.

## Validation

Backend changes must pass:

- L1: TypeScript/lint/build.
- L2: OpenAPI/request/response contract checks for API changes.
- L3: Persona stability, validation diversity, interview state, and insight extraction behavior checks.
- L4: frontend compatibility for contract changes.
