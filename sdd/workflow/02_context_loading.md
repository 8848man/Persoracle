# Context Loading

## Task Matrix

| Task type | Mandatory | Recommended | Never by default |
|---|---|---|---|
| Persona policy change | `policy-origin/02_persona_policy.md`, `sdd/persona/01_persona_system_spec.md` | data model, AI context contract | frontend screens unrelated to Persona edit |
| Validation change | `policy-origin/05_persona_validation_policy.md`, `sdd/persona/02_validation_and_interview_spec.md` | AI context, API contract | release history |
| Interview change | `policy-origin/03_persona_interview_policy.md`, `sdd/persona/02_validation_and_interview_spec.md` | frontend interview flow, data model | unrelated Persona Graph policy unless promotion is touched |
| Insight change | `policy-origin/06_insight_extraction_policy.md`, `sdd/backend/03_data_model.md` | validation/interview spec | full raw chat logs |
| Project summary change | `policy-origin/04_project_context_policy.md`, `sdd/context/02_requirements.md` | AI context contract | Persona Graph policy |
| UI flow change | `sdd/frontend/02_screen_flow.md`, relevant backend API | product concept | unrelated backend internals |
| API/data change | `sdd/backend/02_api_contract.md`, `sdd/backend/03_data_model.md` | frontend consumer spec | policy text unless behavior changes |

## Rule

Load enough context to avoid wrong ownership decisions, but do not load every policy or every implementation area just in case.
