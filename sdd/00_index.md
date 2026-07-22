# Persoracle SDD Index

This is the service-app SDD tree for Persoracle. It references policy source documents in `policy-origin/` and does not duplicate full policy text.

## Upstream Policy Origin

| Policy | Purpose |
|---|---|
| [`../policy-origin/00_index.md`](../policy-origin/00_index.md) | Canonical policy map |
| [`../policy-origin/02_persona_policy.md`](../policy-origin/02_persona_policy.md) | Persona object and lifecycle |
| [`../policy-origin/03_persona_interview_policy.md`](../policy-origin/03_persona_interview_policy.md) | Persona Interview rules |
| [`../policy-origin/04_project_context_policy.md`](../policy-origin/04_project_context_policy.md) | Project Summary rules |
| [`../policy-origin/05_persona_validation_policy.md`](../policy-origin/05_persona_validation_policy.md) | Persona Validation rules |
| [`../policy-origin/06_insight_extraction_policy.md`](../policy-origin/06_insight_extraction_policy.md) | Insight extraction rules |
| [`../policy-origin/07_persona_graph_policy.md`](../policy-origin/07_persona_graph_policy.md) | Persona Graph governance |
| [`../policy-origin/08_privacy_and_safety_policy.md`](../policy-origin/08_privacy_and_safety_policy.md) | Privacy and safety rules |

## Context

| File | Purpose |
|---|---|
| [`context/01_product_concept.md`](./context/01_product_concept.md) | Product concept distilled from `persoracle_concept.md` |
| [`context/02_requirements.md`](./context/02_requirements.md) | Initial functional and non-functional requirements |

## Domain and Persona

| File | Purpose |
|---|---|
| [`domain/01_core_domain_model.md`](./domain/01_core_domain_model.md) | Core entities and lifecycle states |
| [`persona/01_persona_system_spec.md`](./persona/01_persona_system_spec.md) | App-level Persona implementation spec |
| [`persona/02_validation_and_interview_spec.md`](./persona/02_validation_and_interview_spec.md) | Validation and interview domain behavior |
| [`persona/03_preset_persona_library_spec.md`](./persona/03_preset_persona_library_spec.md) | Initial 50 preset Persona library and image asset mapping |

## AI, Backend, Frontend, Infra

| File | Purpose |
|---|---|
| [`ai/01_ai_context_contract.md`](./ai/01_ai_context_contract.md) | AI context packets and model-call boundaries |
| [`ai/02_gemini_local_proxy_contract.md`](./ai/02_gemini_local_proxy_contract.md) | Gemini local proxy security and API contract for MVP v1 |
| [`backend/01_backend_architecture.md`](./backend/01_backend_architecture.md) | Backend module layout and responsibilities |
| [`backend/02_api_contract.md`](./backend/02_api_contract.md) | Initial API contract |
| [`backend/03_data_model.md`](./backend/03_data_model.md) | Initial persisted data model |
| [`backend/04_backend_technology_stack.md`](./backend/04_backend_technology_stack.md) | Backend technology choices and implementation constraints |
| [`frontend/01_frontend_architecture.md`](./frontend/01_frontend_architecture.md) | Frontend module layout and state ownership |
| [`frontend/02_screen_flow.md`](./frontend/02_screen_flow.md) | Initial app screens and user flows |
| [`frontend/03_technology_and_responsive_ui.md`](./frontend/03_technology_and_responsive_ui.md) | Web-first frontend stack and responsive UI rules |
| [`frontend/04_loading_and_interaction_policy.md`](./frontend/04_loading_and_interaction_policy.md) | Shared loading, skeleton, progress, dialog, and animation interaction policy |
| [`frontend/05_mvp_v1_local_storage_spec.md`](./frontend/05_mvp_v1_local_storage_spec.md) | Login-free localStorage MVP scope and replacement path |
| [`infra/01_infra_and_validation.md`](./infra/01_infra_and_validation.md) | Infrastructure assumptions and validation plan |
| [`infra/02_repository_structure.md`](./infra/02_repository_structure.md) | Initial monorepo structure for web, API, workers, and shared contracts |

## Architecture Decisions

| File | Purpose |
|---|---|
| [`architecture/decisions/000_index.md`](./architecture/decisions/000_index.md) | ADR index |
| [`architecture/decisions/ADR-0001-web-first-nextjs-nestjs-stack.md`](./architecture/decisions/ADR-0001-web-first-nextjs-nestjs-stack.md) | Initial web-first frontend and backend technology stack |
| [`architecture/decisions/ADR-0002-project-local-persona-instances.md`](./architecture/decisions/ADR-0002-project-local-persona-instances.md) | Project-local Persona Instance identity decision |

## Rules and Workflow

| File | Purpose |
|---|---|
| [`rules/01_ownership.md`](./rules/01_ownership.md) | File and concept ownership for the Persoracle app |
| [`rules/02_authoring_rules.md`](./rules/02_authoring_rules.md) | SDD authoring rules for this project |
| [`workflow/01_implementation_lifecycle.md`](./workflow/01_implementation_lifecycle.md) | Implementation lifecycle for app changes |
| [`workflow/02_context_loading.md`](./workflow/02_context_loading.md) | Context-loading matrix by task type |
| [`workflow/03_validation.md`](./workflow/03_validation.md) | Validation levels and close-out checklist |

## Deferred Areas

- `sdd/architecture/decisions/` records accepted architecture decisions as they become durable enough to affect data model, AI contracts, or backend migration.
- `release/` is created when the first real deployment occurs.
- `sdd/archive/` is created when the first document is archived.
