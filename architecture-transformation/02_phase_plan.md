# Persoracle Architecture Transformation Phase Plan

## Status

This document defines the ordered transformation plan for Persoracle.

Every phase MUST create architecture gain. Every phase MUST be one Git commit. Agents MUST follow `04_checklist.md` for every phase and MUST satisfy `03_rules.md`.

See also:

- `00_master_plan.md` for mission and execution model.
- `01_architecture.md` for target architecture and dependency rules.
- `05_definition_of_done.md` for final completion criteria.

## Phase Selection Rule

Agents MUST choose the next incomplete phase that creates the largest architecture gain without changing behavior.

Priority order:

1. Backend bootstrap and layer boundaries.
2. Backend validation, DTO, provider, and REST compatibility.
3. Frontend entry point and app bootstrap.
4. Frontend feature boundaries.
5. Frontend page/component/state/service extraction.
6. Shared layer consolidation.
7. RESTful compatibility expansion.
8. Documentation and final completion audit.

Agents MUST NOT choose a small constants/utils extraction when a larger missing layer boundary is ready and safe.

## Phase 0: Baseline Verification

Purpose:

- Establish the current behavior baseline before transformation.

Scope:

- Inspect repository state.
- Run existing characterization tests.
- Record current branch and latest commit in the phase report.

Input conditions:

- Working tree is clean or unrelated changes are explicitly identified.
- Characterization tests exist.

Work:

- Run `git status --short`.
- Run `git branch --show-current`.
- Run `git log -1 --oneline`.
- Run characterization tests.
- Run `node --check` for active JS entry files.

Completion conditions:

- Current state is known.
- Baseline tests pass.
- No implementation files are changed by this phase unless required to repair the baseline.

Validation:

- `node MVP_v1\tests\characterization.test.js`
- `node --check MVP_v1\app.js`
- `node --check MVP_v1\server.js`

Commit criteria:

- Commit only if baseline tests or docs were added or repaired.
- Otherwise no commit is required.

## Phase 1: Backend Bootstrap Boundary

Purpose:

- Reduce `server.js` toward bootstrap-only responsibility.

Scope:

- Backend only.
- Move static serving, HTTP utils, config, middleware, routes, controllers, services, providers, DTO, and validation into `MVP_v1/server/`.

Input conditions:

- Baseline tests pass.
- Legacy API behavior is known.

Work:

- Create or strengthen `MVP_v1/server/` layers.
- Ensure `server.js` only wires modules and starts the HTTP server.
- Preserve all legacy API paths.

Completion conditions:

- `server.js` is under 100 lines or clearly moving toward that target.
- Route/controller/service/provider boundaries exist.
- Static serving remains compatible.

Validation:

- Characterization test.
- Full JS `node --check`.
- Runtime probe for `/api/health`.
- Runtime probe for `/`.
- Runtime probe for `/app.js`.
- Runtime probe for at least one persona image asset.
- `git diff --check`.

Commit criteria:

- One commit with backend bootstrap/layer boundary only.

## Phase 2: Backend Validation Boundary

Purpose:

- Move request validation and input normalization out of services/controllers into validation modules.

Scope:

- Backend validation layer.
- Existing legacy AI endpoints.

Input conditions:

- Backend route/controller/service/provider layers exist.
- Characterization tests pass.

Work:

- Add `server/validation/`.
- Move request body defaulting and validation into validation functions.
- Controllers MUST call validation before services.
- Services MUST receive service-ready inputs.

Completion conditions:

- Services no longer own raw request body validation.
- Validation errors keep existing status codes, error codes, and safe messages.
- Prompt text is unchanged.

Validation:

- Characterization test.
- Full JS `node --check`.
- Runtime probe for empty `/api/ai/project-sync` returning `400 missing_narrative`.
- Runtime probe for no-key AI endpoint returning `503 missing_gemini_api_key`.
- `git diff --check`.

Commit criteria:

- One commit with validation boundary only.

## Phase 3: Backend DTO Boundary

Purpose:

- Separate request and response transport contracts from validation and services.

Scope:

- Backend DTO modules.
- Existing legacy AI endpoint input/output contracts.

Input conditions:

- Validation layer exists.
- Existing response shapes are documented by characterization or probe output.

Work:

- Add request DTO modules for AI use cases.
- Keep response DTO/schema modules separate from provider schemas when needed.
- Ensure validation returns DTO-shaped service inputs.
- Do not alter response shape.

Completion conditions:

- DTO modules define transport shape names.
- Validation imports DTO shape constants or builders where useful.
- Controllers and services no longer duplicate shape knowledge unnecessarily.

Validation:

- Characterization test.
- Full JS `node --check`.
- Legacy API runtime probes.
- `git diff --check`.

Commit criteria:

- One commit with DTO boundary only.

## Phase 4: Backend RESTful Compatibility Routes

Purpose:

- Introduce RESTful resource routes without breaking legacy routes.

Scope:

- Backend routes/controllers only where needed.
- Add compatibility tests or runtime probes for new route aliases.

Input conditions:

- Route/controller/service layers are stable.
- Legacy endpoints pass tests.

Work:

- Add RESTful resource routes that call existing use cases.
- Keep legacy `/api/ai/*` routes active.
- Do not change legacy response bodies.
- Document any route as alias or compatibility route.

Completion conditions:

- RESTful routes exist for the selected resource.
- Legacy route and RESTful route share the same service use case.
- Public behavior remains stable.

Validation:

- Characterization test.
- Full JS `node --check`.
- Runtime probe for legacy route.
- Runtime probe for new RESTful route.
- `git diff --check`.

Commit criteria:

- One commit per resource family, not all resources at once.

## Phase 5: Frontend Bootstrap Boundary

Purpose:

- Turn `app.js` into an entry point that delegates to `src/app/bootstrap.js`.

Scope:

- Frontend only.
- Initial `src/app/` creation.

Input conditions:

- Backend tests pass.
- Frontend characterization tests pass.
- Current browser entry path remains `MVP_v1/app.js`.

Work:

- Create `MVP_v1/src/app/bootstrap.js`.
- Move initialization orchestration from `app.js` into bootstrap without behavior change.
- Keep global browser compatibility if required by the current script loading model.

Completion conditions:

- `app.js` is smaller.
- Bootstrap owns initialization.
- No UI behavior changes.

Validation:

- Characterization test.
- `node --check MVP_v1/app.js`.
- `node --check` for created frontend modules.
- Browser/static runtime probe if available.
- `git diff --check`.

Commit criteria:

- One commit with frontend bootstrap boundary only.

## Phase 6: Frontend Shared Constants and I18N Boundary

Purpose:

- Move stable constants and I18N dictionaries out of `app.js` into shared modules.

Scope:

- Frontend shared constants.
- Frontend shared I18N.

Input conditions:

- Frontend bootstrap boundary exists.
- Characterization tests cover at least key localized behavior.

Work:

- Create `src/shared/constants/`.
- Create `src/shared/i18n/`.
- Move dictionaries and stable constants without changing values.
- Keep access APIs stable for code not yet migrated.

Completion conditions:

- I18N content is not embedded in page or service logic.
- Constants are not duplicated.
- `app.js` is smaller.

Validation:

- Characterization test.
- Full JS `node --check`.
- UI language behavior probe if available.
- `git diff --check`.

Commit criteria:

- One commit with constants/I18N boundary only.

## Phase 7: Frontend State Boundary

Purpose:

- Move global state and persistence into feature/shared state stores.

Scope:

- Frontend state modules.
- Local storage adapter boundary.

Input conditions:

- Bootstrap and shared constants/I18N boundaries exist.
- localStorage compatibility requirements are known.

Work:

- Create feature stores for project, personas, summary, interview, memo, and UI where appropriate.
- Create persistence adapter for the existing localStorage key.
- Preserve the exact storage key and stored data compatibility.

Completion conditions:

- `app.js` no longer owns raw global state as primary responsibility.
- State mutation functions are owned by stores.
- localStorage compatibility is preserved.

Validation:

- Characterization test.
- Full JS `node --check`.
- localStorage export/reset behavior probe if available.
- `git diff --check`.

Commit criteria:

- One commit per coherent state boundary if the full state migration is too large.

## Phase 8: Frontend API Client and Service Boundary

Purpose:

- Separate frontend API calls and deterministic fallback orchestration from UI rendering.

Scope:

- Frontend services.
- Shared API client.

Input conditions:

- State boundary exists or service extraction can preserve current state access through adapters.

Work:

- Create `src/shared/services/api-client.js`.
- Create feature services for summary, personas, validation, interview, and project workflows.
- Move raw `fetch` calls behind service functions.
- Preserve deterministic fallback behavior.

Completion conditions:

- Components/pages do not perform raw API calls.
- Feature services own use-case operations.
- AI/local fallback behavior is unchanged.

Validation:

- Characterization test.
- Full JS `node --check`.
- no-key fallback runtime probe.
- `git diff --check`.

Commit criteria:

- One commit per feature service family.

## Phase 9: Frontend Feature Page Boundaries

Purpose:

- Split major workflows into feature pages.

Scope:

- Frontend feature pages.
- Existing DOM rendering moved from `app.js`.

Input conditions:

- Bootstrap and enough state/service boundaries exist to support page extraction.

Work:

- Create feature page modules.
- Move page-level rendering for project, summary, personas, validation/results, interview, memo, workspace, and settings.
- Keep DOM structure and CSS classes unchanged unless required by exact behavior preservation.

Completion conditions:

- Pages compose feature components and services.
- `app.js` is significantly smaller.
- No UX changes.

Validation:

- Characterization test.
- Full JS `node --check`.
- Browser rendering probe if available.
- `git diff --check`.

Commit criteria:

- One commit per page/workflow boundary.

## Phase 10: Frontend Component Boundaries

Purpose:

- Move reusable DOM units into components.

Scope:

- Feature components.
- Shared components only for cross-feature UI.

Input conditions:

- Page boundaries exist for selected workflow.

Work:

- Extract components such as SummaryCard, PersonaCard, PersonaChip, PersonaSelector, Modal, Toast, ProgressBar, ProjectBriefForm, InterviewDialog, and DecisionMemo.
- Preserve DOM structure, class names, text, and event behavior.
- Keep shared components minimal.

Completion conditions:

- Reusable DOM rendering no longer lives in `app.js`.
- Components are owned by feature folders unless used by multiple features.
- `app.js` approaches entry-point size.

Validation:

- Characterization test.
- Full JS `node --check`.
- UI rendering probe if available.
- `git diff --check`.

Commit criteria:

- One commit per component family.

## Phase 11: Frontend Feature Completion Audit

Purpose:

- Ensure feature modules own their pages, components, services, and state.

Scope:

- Frontend architecture only.
- No product changes.

Input conditions:

- Major pages/components/services/state have been migrated.

Work:

- Inspect dependencies.
- Move misplaced code to correct feature or shared layer.
- Remove compatibility shims only when no longer referenced.

Completion conditions:

- `app.js` is entry point only and under 150 lines.
- Shared modules have no feature dependencies.
- Feature folders are cohesive.

Validation:

- Characterization test.
- Full JS `node --check`.
- Browser/static runtime probe.
- `git diff --check`.

Commit criteria:

- One commit for audit fixes only if behavior remains unchanged.

## Phase 12: Final Architecture Audit

Purpose:

- Prove `05_definition_of_done.md` is fully satisfied.

Scope:

- Backend, frontend, documentation, tests.

Input conditions:

- All planned boundaries exist.
- Tests pass.

Work:

- Review every completion criterion.
- Run full validation.
- Update architecture documentation only if it describes actual final state.

Completion conditions:

- Every Definition of Done item is satisfied.
- No known architecture blocker remains.
- Existing behavior is preserved.

Validation:

- Characterization test.
- Full JS `node --check`.
- Static/runtime probes for backend and frontend.
- `git diff --check`.
- Manual architecture dependency review.

Commit criteria:

- One final audit commit if documentation or small alignment changes are required.
- No commit is required if no files change.
