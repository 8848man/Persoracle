# Ownership

## File Ownership

| Area | Owns | Must not redefine |
|---|---|---|
| Policy Origin | `policy-origin/` | Implementation details, API shapes |
| Context | `sdd/context/` | Full policy text |
| Domain | `sdd/domain/` | UI/API implementation details |
| Persona | `sdd/persona/` | Policy source text |
| AI | `sdd/ai/` | Persona policy or data model ownership |
| Backend | `sdd/backend/` | Product policy |
| Frontend | `sdd/frontend/` | API persistence rules |
| Infra | `sdd/infra/` | Product behavior |
| Architecture Decisions | `sdd/architecture/decisions/` | Current app behavior or policy text |
| Workflow/Rules | `sdd/workflow/`, `sdd/rules/` | Product requirements |

## Cross-Boundary Rules

- Policy changes happen in `policy-origin/` first.
- API shape changes update backend contract and any consuming frontend spec in the same task.
- Persona object schema changes update persona spec, backend data model, AI context contract, and validation checks together.
- User-visible workflow changes update context requirements and frontend screen flow together.
- Technology stack changes require an ADR update or superseding ADR before implementation specs are changed.
