# Core Domain Model

## Entities

| Entity | Purpose |
|---|---|
| User | Owns projects and settings |
| Project | User's idea under validation |
| Project Summary | Compact AI-generated context for validation/interview |
| Persona | Base, Project, Custom, or Community Persona |
| Validation Run | One evaluation pass across selected Personas |
| Persona Feedback | One Persona's result inside a validation run |
| Interview Session | Follow-up conversation with one Persona |
| Insight | Durable learning extracted from validation or interview |

## Project Lifecycle

```text
Draft
  -> Summarized
  -> Personas Selected
  -> Validated
  -> Interviewing
  -> Insight Ready
```

## Persona Lifecycle

```text
Base Persona
  -> Project Persona
  -> Custom Persona
  -> Community Candidate
  -> Community Persona
  -> Base Persona
```

## Validation Run Lifecycle

```text
Queued
  -> Running
  -> Completed
  -> Failed
```

## Interview Session Lifecycle

```text
Open
  -> Active
  -> Summarized
  -> Closed
```

## Domain Invariants

- A Validation Run belongs to exactly one Project.
- Persona Feedback belongs to exactly one Validation Run and one Persona version.
- A Persona Interview must reference a Persona Feedback record unless explicitly marked as preview.
- Insight must reference at least one source: validation, interview, or synthesis.
- Project Summary is the context source for validation and interview.
