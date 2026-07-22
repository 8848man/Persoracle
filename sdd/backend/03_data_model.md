# Data Model

## Tables or Collections

| Entity | Key fields |
|---|---|
| users | id, email, createdAt |
| projects | id, userId, name, rawInputRef, summary, createdAt, updatedAt |
| personas | id, version, type, status, objectJson, createdAt, updatedAt |
| project_personas | id, projectId, basePersonaId, basePersonaVersion, patchJson, snapshotJson |
| validation_runs | id, projectId, status, createdAt, completedAt |
| persona_feedback | id, validationRunId, personaId, personaVersion, feedbackJson |
| interview_sessions | id, projectId, personaFeedbackId, status, conversationSummary, personaStateJson |
| interview_messages | id, sessionId, role, content, createdAt |
| insights | id, projectId, sourceType, sourceId, claim, evidenceJson, impact, confidence, status |

## Storage Rules

- Store summaries and insights as durable project artifacts.
- Do not store full raw chat history by default beyond the active/recent message policy.
- Store Persona version references on feedback and insights.
- Store Custom Persona promotion candidates only after anonymization.
- Treat BullMQ/Redis as the execution queue, not the durable product record.
- Persist user-visible job status on validation_runs and interview_sessions so the UI can recover after refresh.

## Deferred Decisions

- Raw source document retention.
- Transcript retention option.
- Vector/search storage for Persona Graph.

## Resolved Technology Decisions

- Primary database: PostgreSQL.
- ORM/migrations: Prisma.
- Queue execution: Redis + BullMQ.
