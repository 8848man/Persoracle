# Persoracle Architecture Transformation Master Plan

## Status

This document is the top-level operating specification for the Persoracle Architecture Transformation Project.

Every AI agent working on Persoracle MUST read this document before starting a transformation phase. This document defines the project purpose, target outcome, execution model, and the role of each companion document.

Normative keywords:

- MUST means the rule is mandatory.
- MUST NOT means the action is forbidden.
- SHOULD means the action is preferred unless a stronger rule conflicts.
- MAY means the action is allowed but not required.

## Project Purpose

Persoracle is a working MVP created rapidly with AI assistance. The MVP currently preserves the product experience and passes characterization checks, but its architecture is not production grade.

The project purpose is to transform Persoracle from a working MVP into a production-grade architecture while preserving all existing behavior.

The transformation MUST prioritize architecture boundaries over superficial file splitting.

The transformation MUST answer yes to at least one of these questions for every phase:

- Does this phase create or strengthen a layer boundary?
- Does this phase create or strengthen a feature boundary?
- Does this phase reduce coupling between runtime responsibilities?
- Does this phase increase cohesion inside a module, layer, or feature?

If a phase cannot answer yes to at least one question above, the phase MUST NOT start.

## Current State

Agents MUST verify the actual current state before every phase. Do not trust this section as a substitute for inspection.

Baseline state at the time this operating manual was introduced:

- `MVP_v1/app.js` remains a large frontend monolith.
- `MVP_v1/server.js` has begun moving toward bootstrap-only responsibility.
- `MVP_v1/server/` contains backend layers for routes, controllers, services, providers, middleware, validation, DTO, config, and utilities.
- Existing public API paths under `/api/ai/*` remain compatibility endpoints.
- The project relies on characterization testing to protect existing behavior.
- The project has no database schema migration target in the current MVP.

## Final Goal

The project is complete only when all backend, frontend, architecture, testing, and maintainability conditions in `05_definition_of_done.md` are satisfied.

Backend final state:

- `MVP_v1/server.js` MUST perform bootstrap only.
- Routes MUST contain routing only.
- Controllers MUST contain HTTP request and response handling only.
- Services MUST contain business orchestration only.
- Providers MUST contain external AI/provider communication only.
- Middleware MUST contain cross-cutting HTTP concerns only.
- DTO modules MUST define transport shapes.
- Validation modules MUST validate and normalize input contracts.
- Config modules MUST own runtime configuration and environment loading.
- Legacy API compatibility MUST be preserved until explicitly deprecated by a documented compatibility phase.

Frontend final state:

- `MVP_v1/app.js` MUST be an entry point only.
- Pages MUST be separated by screen/workflow responsibility.
- Components MUST own reusable DOM rendering and UI behavior.
- Feature modules MUST own feature-specific pages, components, services, and state.
- Shared modules MUST contain only code used by multiple features.
- API calls MUST be isolated behind frontend services or API clients.
- State MUST be separated by feature or shared UI responsibility.
- I18N, constants, utilities, prompts, and assets MUST be separated from page and component orchestration.

## Architecture Vision

Persoracle MUST move toward a feature-first, layered architecture:

- Backend uses Layered Architecture.
- Frontend uses Feature Architecture.
- Shared code is minimized and intentional.
- Public interfaces remain stable during migration.
- Each phase creates an architecture boundary that future phases can build upon.

Target backend dependency direction:

```text
server.js
  -> routes
  -> controllers
  -> validation / dto
  -> services
  -> providers / config / utils
```

Target frontend dependency direction:

```text
src/app
  -> features/*
  -> shared/*
```

Features MAY depend on shared modules. Shared modules MUST NOT depend on features.

## Non-Negotiable Preservation Rules

Every phase MUST preserve:

- Existing user experience.
- Existing public API behavior.
- Existing prompt text and prompt semantics.
- Existing localStorage compatibility.
- Existing characterization test coverage.
- Existing deterministic fallback behavior.
- Existing asset paths unless a compatibility shim is included in the same phase.

Every phase MUST NOT:

- Add product features.
- Change UX.
- Change API response shapes.
- Change Gemini or AI prompt text.
- Change storage keys.
- Replace characterization tests with weaker assertions.
- Perform unrelated cleanup.
- Mix backend and frontend transformation unless the phase explicitly exists to preserve a cross-boundary contract.

## Overall Execution Flow

Every phase MUST follow this flow:

1. Inspect current state.
2. Identify the architecture boundary created by the phase.
3. Define scope and non-scope.
4. Implement only the selected phase.
5. Run required validation.
6. Perform architecture review.
7. Fix issues found during review.
8. Decide commit readiness.
9. Commit exactly one phase.
10. Report completed work and recommend the next phase.

One phase MUST equal one Git commit.

If validation fails, the agent MUST fix the phase before committing. If the phase cannot be fixed without changing behavior, the agent MUST stop and report the blocker.

## Document Map

Agents MUST use the documents as follows:

- `00_master_plan.md`: Top-level mission, execution model, and document index.
- `01_architecture.md`: Target architecture, dependency rules, boundaries, directory structure, and naming conventions.
- `02_phase_plan.md`: Ordered architecture transformation phases with scope, entry conditions, validation, and commit criteria.
- `03_rules.md`: Mandatory rules and decision priorities for all agents.
- `04_checklist.md`: Per-phase checklist that MUST be followed before commit.
- `05_definition_of_done.md`: Completion criteria for the entire transformation.

## Phase Selection Rule

Agents MUST select the next phase using this priority order:

1. Creates a new layer boundary.
2. Creates a feature boundary.
3. Separates a responsibility currently mixed into another layer.
4. Reduces coupling.
5. Increases cohesion.
6. Keeps diff small.

Small diff is valuable, but it MUST NOT outrank architecture gain.

## Completion Rule

The Architecture Transformation Project MUST continue until `05_definition_of_done.md` is fully satisfied.

If any final condition is incomplete, the project is not done, even if all tests pass.
