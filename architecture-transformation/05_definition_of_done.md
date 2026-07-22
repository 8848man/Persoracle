# Persoracle Architecture Transformation Definition of Done

## Status

This document defines the completion criteria for the full Architecture Transformation Project.

The project is not complete until every required condition in this document is satisfied.

See also:

- `00_master_plan.md` for project mission.
- `01_architecture.md` for target architecture.
- `02_phase_plan.md` for transformation phases.
- `03_rules.md` for mandatory constraints.
- `04_checklist.md` for per-phase execution.

## Global Completion Rule

Persoracle Architecture Transformation is done only when:

- Backend completion criteria are satisfied.
- Frontend completion criteria are satisfied.
- Architecture completion criteria are satisfied.
- Code quality criteria are satisfied.
- Testing criteria are satisfied.
- Maintainability criteria are satisfied.
- Existing user experience and public API behavior are preserved.

Passing tests alone does not mean the project is done.

## Backend Definition of Done

### Bootstrap

- [ ] `MVP_v1/server.js` performs bootstrap only.
- [ ] `MVP_v1/server.js` is 100 lines or fewer.
- [ ] `MVP_v1/server.js` does not contain prompt text.
- [ ] `MVP_v1/server.js` does not contain route-specific business logic.
- [ ] `MVP_v1/server.js` does not contain validation rules.
- [ ] `MVP_v1/server.js` does not contain provider HTTP calls.

### Routes

- [ ] Backend routes live under `MVP_v1/server/routes/`.
- [ ] Route modules contain route matching and dispatch only.
- [ ] Route modules do not read request bodies.
- [ ] Route modules do not compose prompts.
- [ ] Route modules do not call providers.
- [ ] Legacy `/api/ai/*` routes remain compatible.
- [ ] RESTful resource routes exist for current backend use cases or are explicitly documented as pending.

### Controllers

- [ ] Controllers live under `MVP_v1/server/controllers/`.
- [ ] Controllers own HTTP request/response handling.
- [ ] Controllers call validation before service use cases.
- [ ] Controllers do not contain prompt text.
- [ ] Controllers do not call external providers directly.
- [ ] Controllers do not contain business orchestration beyond HTTP coordination.

### Services

- [ ] Services live under `MVP_v1/server/services/`.
- [ ] Services own business use-case orchestration.
- [ ] Services receive validated service-ready input objects.
- [ ] Services call provider interfaces instead of raw external APIs.
- [ ] Services do not read raw request objects.
- [ ] Services do not write HTTP responses.
- [ ] Services do not access environment variables directly.

### Providers

- [ ] Providers live under `MVP_v1/server/providers/`.
- [ ] Gemini communication is hidden behind a provider interface.
- [ ] Provider-specific request format is isolated in provider modules.
- [ ] Provider-specific response parsing is isolated in provider modules.
- [ ] Provider failures are converted into stable application errors.
- [ ] Adding another AI provider does not require changing controller code.

### Middleware

- [ ] Middleware lives under `MVP_v1/server/middleware/`.
- [ ] CORS and origin checks are middleware responsibilities.
- [ ] Middleware does not contain business logic.
- [ ] Middleware does not call providers.

### Validation

- [ ] Validation lives under `MVP_v1/server/validation/`.
- [ ] Request validation is not embedded in services.
- [ ] Validation returns service-ready inputs.
- [ ] Validation preserves existing error status codes, codes, and safe messages.
- [ ] Validation is covered by characterization tests or runtime probes.

### DTO

- [ ] DTO/schema modules live under `MVP_v1/server/dto/`.
- [ ] DTO/schema modules define transport and provider response shapes.
- [ ] DTO/schema modules do not perform runtime validation.
- [ ] DTO/schema modules are reused instead of duplicated.

### Config

- [ ] Config lives under `MVP_v1/server/config/`.
- [ ] Environment loading is isolated in config.
- [ ] Runtime host, port, model, root paths, and key access are provided by config.
- [ ] Services and controllers do not access `process.env` directly.

## Frontend Definition of Done

### Entry Point

- [ ] `MVP_v1/app.js` is entry point only.
- [ ] `MVP_v1/app.js` is 150 lines or fewer.
- [ ] `MVP_v1/app.js` delegates bootstrap to `MVP_v1/src/app/bootstrap.js`.
- [ ] `MVP_v1/app.js` does not contain I18N dictionaries.
- [ ] `MVP_v1/app.js` does not contain feature rendering logic.
- [ ] `MVP_v1/app.js` does not contain raw API calls.
- [ ] `MVP_v1/app.js` does not contain feature state stores.

### App Layer

- [ ] `MVP_v1/src/app/bootstrap.js` exists.
- [ ] `MVP_v1/src/app/router.js` exists or routing is explicitly unnecessary and documented.
- [ ] App layer composes features.
- [ ] App layer does not contain feature-specific business logic.

### Feature Architecture

- [ ] `MVP_v1/src/features/` exists.
- [ ] Project feature module exists.
- [ ] Summary feature module exists.
- [ ] Personas feature module exists.
- [ ] Validation/results feature module exists.
- [ ] Interview feature module exists.
- [ ] Memo feature module exists if memo remains product behavior.
- [ ] Workspace/settings feature modules exist if those workflows remain product behavior.
- [ ] Each feature owns its pages, components, services, and state where applicable.

### Pages

- [ ] Major screens/workflows are represented as page modules.
- [ ] Page modules compose components.
- [ ] Page modules use services and state instead of raw global logic.
- [ ] Page modules do not perform raw provider calls.

### Components

- [ ] Reusable DOM units are component modules.
- [ ] Persona cards/chips/selectors are components.
- [ ] Summary card is a component.
- [ ] Toast is a component or shared UI service/component.
- [ ] Modal/dialog behavior is componentized.
- [ ] Progress UI is componentized.
- [ ] Components preserve existing CSS classes and DOM behavior.
- [ ] Components do not perform raw API calls.

### Services and API Client

- [ ] Frontend API calls are isolated behind services or API clients.
- [ ] Raw `fetch` calls do not appear in page/component modules.
- [ ] Feature services own feature operations.
- [ ] Deterministic fallback behavior is preserved.
- [ ] Legacy backend API compatibility remains supported.

### State

- [ ] Feature state lives under feature `state/` modules or shared state when cross-feature.
- [ ] State modules own mutations.
- [ ] State modules preserve localStorage compatibility.
- [ ] State modules do not manipulate DOM directly.
- [ ] UI state is separated from domain state where practical.

### Shared Layer

- [ ] `MVP_v1/src/shared/` exists.
- [ ] Shared components are used by more than one feature or explicitly justified.
- [ ] Shared services are provider/resource generic.
- [ ] Shared utilities are pure or low-level.
- [ ] Shared constants are not duplicated in feature modules.
- [ ] Shared I18N owns dictionaries/messages.
- [ ] Shared modules do not depend on feature modules.

## Architecture Definition of Done

- [ ] Backend dependency direction follows `01_architecture.md`.
- [ ] Frontend dependency direction follows `01_architecture.md`.
- [ ] No circular dependencies are introduced.
- [ ] Each module has one primary responsibility.
- [ ] Feature-specific code is not placed in shared.
- [ ] Provider-specific code is not placed in services/controllers.
- [ ] HTTP-specific code is not placed in business services.
- [ ] DOM-specific code is not placed in state modules.
- [ ] Architecture documentation matches actual code structure.
- [ ] Legacy compatibility strategy is documented.

## Code Quality Definition of Done

- [ ] Files are named using the naming conventions in `01_architecture.md`.
- [ ] New files are cohesive and have stable public exports.
- [ ] Unused compatibility shims are removed only after tests prove they are unused.
- [ ] No unrelated formatting churn remains.
- [ ] No dead code is introduced.
- [ ] No new global variables are introduced unless required for compatibility and documented.
- [ ] Existing code style is preserved until a dedicated formatting phase exists.

## Testing Definition of Done

- [ ] `node MVP_v1\tests\characterization.test.js` passes.
- [ ] `node --check MVP_v1\app.js` passes.
- [ ] `node --check MVP_v1\server.js` passes.
- [ ] All created JavaScript modules pass `node --check`.
- [ ] `git diff --check` passes for final changes.
- [ ] Backend runtime probes pass for `/api/health`, static assets, and AI no-key fallback.
- [ ] Validation errors preserve existing status, code, and message.
- [ ] Frontend behavior has characterization or equivalent runtime coverage.
- [ ] localStorage compatibility is verified.

## Maintainability Definition of Done

- [ ] A new backend use case can be added by creating route/controller/service/provider/validation/DTO modules without editing unrelated layers.
- [ ] A new frontend feature can be added under `src/features/<feature>/` without editing unrelated feature modules.
- [ ] A new AI provider can be added under `server/providers/` without changing controllers.
- [ ] A new UI component can be added under the owning feature or shared layer without modifying `app.js`.
- [ ] A future agent can locate the owner of a responsibility from directory structure alone.
- [ ] The architecture manual in `architecture-transformation/` remains current and usable.

## Final Audit Requirement

Before declaring the project complete, an agent MUST perform a final audit and report:

- Backend criteria status.
- Frontend criteria status.
- Architecture criteria status.
- Code quality criteria status.
- Testing criteria status.
- Maintainability criteria status.
- Remaining risks, if any.

If any checkbox in this document remains incomplete, the project MUST NOT be declared complete.
