# Requirements

## Functional Requirements

| ID | Requirement |
|---|---|
| FR-PROJ-01 | User can create a project by entering structured fields or a title plus narrative project description |
| FR-PROJ-02 | System generates a Project Summary from the raw input |
| FR-PROJ-03 | System can sync narrative project input into structured fields before downstream Persona recommendation |
| FR-PROJ-04 | Empty project fields expose localized examples and can be filled from a preset without overwriting existing user input |
| FR-PERS-01 | System recommends 3-5 Personas from the Persona Library based on Project Summary |
| FR-PERS-02 | User can select recommended Personas |
| FR-PERS-03 | User can edit allowed Persona fields to create Project Personas |
| FR-PERS-04 | User can create a Custom Persona when no suitable Base Persona exists |
| FR-VAL-01 | System runs Persona Validation for selected Personas |
| FR-VAL-02 | Each Persona produces a distinct verdict, objections, adoption reasons, and improvement suggestions |
| FR-INT-01 | User can start a follow-up interview from a Persona Validation result |
| FR-INT-02 | Interview preserves Persona stability while allowing opinion changes from new project facts |
| FR-INS-01 | System extracts Interview Summary and Insight candidates |
| FR-INS-02 | Project stores insights, summaries, and Persona State instead of full raw chat history by default |

## Non-Functional Requirements

| ID | Requirement |
|---|---|
| NFR-AI-01 | AI calls use compact structured context packets rather than full project/chat history |
| NFR-AI-02 | Persona responses cite project facts or mark assumptions |
| NFR-SAFE-01 | Persona reasoning must avoid deterministic demographic stereotyping |
| NFR-PRIV-01 | Custom Persona promotion requires anonymization |
| NFR-QUAL-01 | Validation outputs must preserve disagreement between Personas |
| NFR-COST-01 | Interview context uses summary plus recent messages to bound token cost |

## Traceability

Policy owners:

- Persona behavior: `policy-origin/02_persona_policy.md`
- Interview behavior: `policy-origin/03_persona_interview_policy.md`
- Project Summary: `policy-origin/04_project_context_policy.md`
- Validation output: `policy-origin/05_persona_validation_policy.md`
- Insights: `policy-origin/06_insight_extraction_policy.md`
- Persona Graph: `policy-origin/07_persona_graph_policy.md`
- Privacy/safety: `policy-origin/08_privacy_and_safety_policy.md`
