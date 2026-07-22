# Backend API Contract

## Conventions

All responses use JSON. Error responses should include:

```json
{
  "error": {
    "code": "",
    "message": ""
  }
}
```

## Project APIs

| Method | Path | Purpose |
|---|---|---|
| POST | `/projects` | Create project from raw idea text |
| GET | `/projects/{projectId}` | Read project and summary |
| POST | `/projects/{projectId}/summary` | Generate or regenerate Project Summary |

## MVP v1 Local Proxy APIs

These endpoints exist only in `MVP_v1/server.js` for local Gemini testing. Production APIs should replace them with authenticated backend routes.

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/health` | Check local proxy status |
| POST | `/api/ai/project-sync` | Sync narrative input into structured project fields |
| POST | `/api/ai/project-summary` | Generate Project Summary through Gemini |
| POST | `/api/ai/persona-recommend` | Recommend Personas through Gemini |
| POST | `/api/ai/persona-validation` | Generate Persona Validation feedback through Gemini |
| POST | `/api/ai/persona-interview` | Generate a follow-up Persona Interview reply through Gemini |
| POST | `/api/ai/interview-summary` | Generate Interview Summary and insight candidate through Gemini |

## Persona APIs

| Method | Path | Purpose |
|---|---|---|
| GET | `/personas/base` | List Base Personas |
| POST | `/projects/{projectId}/personas/recommend` | Recommend Personas for a project |
| POST | `/projects/{projectId}/personas` | Create Project Persona patch or Custom Persona |
| GET | `/projects/{projectId}/personas` | List selected Project Personas |

## Validation APIs

| Method | Path | Purpose |
|---|---|---|
| POST | `/projects/{projectId}/validations` | Start validation run and enqueue Persona validation jobs |
| GET | `/projects/{projectId}/validations/{runId}` | Get validation run and feedback |
| GET | `/projects/{projectId}/validations/{runId}/events` | Stream validation progress events when supported |

## Interview APIs

| Method | Path | Purpose |
|---|---|---|
| POST | `/projects/{projectId}/interviews` | Open interview from Persona Feedback |
| POST | `/projects/{projectId}/interviews/{sessionId}/messages` | Send user message and receive Persona reply |
| GET | `/projects/{projectId}/interviews/{sessionId}/events` | Stream reply/progress events when supported |
| POST | `/projects/{projectId}/interviews/{sessionId}/close` | Close interview and generate summary |

## Insight APIs

| Method | Path | Purpose |
|---|---|---|
| GET | `/projects/{projectId}/insights` | List project insights |
| PATCH | `/projects/{projectId}/insights/{insightId}` | Update insight status |

## Contract Gaps

Exact request/response schemas should be filled in when implementation begins and must follow `sdd/backend/03_data_model.md`.

## Async Response Rules

Validation creation returns a `runId` immediately after enqueueing work. The client reads status through the validation detail endpoint or progress stream.

Interview message send may return either a completed Persona reply or a pending message/job reference if the provider path streams or queues the response. The frontend must handle loading, partial progress, retry, and failure states.

Progress event payloads must never include hidden Persona bias, provider raw traces, or hidden model reasoning.
