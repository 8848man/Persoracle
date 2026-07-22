# Persoracle Architecture Transformation Rules

## Status

This document defines mandatory rules for all AI agents transforming Persoracle.

Agents MUST follow this document for every phase. If another instruction conflicts with this document, the stricter behavior-preservation rule wins unless the user explicitly changes the project goal.

See also:

- `00_master_plan.md` for mission and execution flow.
- `01_architecture.md` for target boundaries.
- `04_checklist.md` for phase execution checklist.
- `05_definition_of_done.md` for final completion criteria.

## Absolute Prohibitions

Agents MUST NOT:

- Add product features.
- Change UX.
- Change visual design.
- Change API response shapes.
- Change public API paths without legacy compatibility.
- Change Gemini prompt text.
- Change AI prompt semantics.
- Change localStorage keys.
- Change exported workspace JSON shape unless a compatibility phase explicitly requires it.
- Change database schema. The current MVP has no active DB migration target.
- Remove deterministic fallback behavior.
- Replace characterization tests with weaker tests.
- Delete tests because they are difficult to satisfy.
- Perform unrelated cleanup.
- Mix unrelated backend and frontend transformations in one phase.
- Move files only for cosmetic organization without creating a boundary.
- Create a parallel architecture folder as the active runtime unless the phase includes automated equivalence checks against the existing runtime.

## Behavior Preservation Rules

Every phase MUST preserve:

- Existing user-visible text.
- Existing CSS class behavior.
- Existing DOM behavior unless the phase explicitly has UI compatibility tests proving no UX change.
- Existing endpoint status codes.
- Existing endpoint response body structure.
- Existing error codes and safe messages.
- Existing provider fallback behavior.
- Existing localStorage compatibility.
- Existing asset path behavior.

If behavior changes accidentally, the agent MUST revert or fix the behavior before committing.

## Prompt Preservation Rules

Prompt text is a public behavioral contract.

Agents MUST NOT:

- Rewrite prompt sentences.
- Reorder prompt sections.
- Add new instructions to prompts.
- Remove prompt instructions.
- Change token limits.
- Change provider generation config.
- Change response schemas for semantic reasons.

Agents MAY move prompt text between files only when:

- The exact string content is preserved.
- Characterization tests pass.
- Runtime probes for affected endpoints pass.

## API Compatibility Rules

Legacy API paths MUST remain valid:

```text
GET  /api/health
POST /api/ai/project-sync
POST /api/ai/project-summary
POST /api/ai/persona-recommend
POST /api/ai/persona-validation
POST /api/ai/persona-interview
POST /api/ai/interview-summary
```

RESTful routes MAY be added only as compatibility aliases until a documented API migration exists.

Agents MUST NOT remove a legacy route unless all of these are true:

- A deprecation phase exists in `02_phase_plan.md`.
- Characterization tests cover both old and new behavior before removal.
- The user explicitly approves removal.

## Characterization Test Rules

Agents MUST run characterization tests every phase.

Agents MUST NOT edit characterization tests unless:

- The test has a bug that misrepresents existing behavior.
- The phase adds stronger characterization coverage.
- The change is required to keep tests aligned with unchanged behavior.

When changing tests, agents MUST explain:

- Why the test changed.
- What behavior is still protected.
- Why the change is not weakening coverage.

## Architecture Gain Rules

Each phase MUST create architecture gain.

Valid architecture gain:

- Creates a missing layer.
- Moves a responsibility into the correct layer.
- Creates a feature boundary.
- Removes direct dependency on an implementation detail.
- Converts a monolithic function group into a cohesive module with stable inputs and outputs.
- Adds compatibility routing that prepares RESTful migration without breaking legacy routes.

Invalid architecture gain:

- Renaming files without dependency improvement.
- Moving constants while a larger missing layer remains blocked only by preference.
- Formatting-only changes.
- Unrelated cleanup.
- Splitting one file into many files with the same mixed responsibilities.

## Phase Scope Rules

One phase MUST equal one Git commit.

A phase MUST have:

- One primary architecture boundary.
- A written scope.
- A written non-scope.
- Validation results.
- Architecture review.

Agents MUST NOT combine:

- Backend provider refactor with frontend UI extraction.
- RESTful route addition with prompt changes.
- Component extraction with CSS redesign.
- State migration with storage format changes.
- Test rewrite with unrelated implementation changes.

## Decision Priority

When choices conflict, agents MUST use this priority order:

1. Preserve existing behavior.
2. Preserve public interfaces.
3. Preserve prompt semantics.
4. Preserve characterization tests.
5. Create architecture boundary.
6. Reduce coupling.
7. Increase cohesion.
8. Keep diff understandable.
9. Improve readability.

If preserving behavior conflicts with architecture purity, behavior preservation wins.

## File Ownership Rules

Backend ownership:

- `server.js` owns bootstrap only.
- `server/routes/` owns routing only.
- `server/controllers/` owns HTTP request/response handling.
- `server/services/` owns business orchestration.
- `server/providers/` owns external provider communication.
- `server/middleware/` owns cross-cutting HTTP concerns.
- `server/validation/` owns request validation and normalization.
- `server/dto/` owns transport/schema definitions.
- `server/config/` owns runtime configuration.

Frontend ownership:

- `app.js` owns entry point only.
- `src/app/` owns application bootstrap and routing.
- `src/features/<feature>/pages/` owns page composition.
- `src/features/<feature>/components/` owns feature UI units.
- `src/features/<feature>/services/` owns feature operations.
- `src/features/<feature>/state/` owns feature state.
- `src/shared/` owns only cross-feature reusable code.

## Dependency Rules

Agents MUST enforce the dependency rules in `01_architecture.md`.

In particular:

- Services MUST NOT depend on raw HTTP request/response objects.
- Providers MUST NOT depend on controllers.
- Shared frontend modules MUST NOT depend on feature modules.
- UI components MUST NOT perform raw provider calls.
- State modules MUST NOT manipulate DOM directly.

## Commit Rules

Before committing, agents MUST:

- Run required validation.
- Confirm `git diff --check` passes.
- Inspect staged diff.
- Confirm the staged diff contains only the phase scope.
- Use a commit message describing the architecture boundary.

Commit message format SHOULD be:

```text
refactor: <architecture boundary>
```

Examples:

```text
refactor: introduce project feature state store
refactor: add persona api client boundary
refactor: extract summary page module
```

## Reporting Rules

Every phase report MUST include:

- Changed files.
- Architecture gain.
- New or strengthened boundary.
- Responsibility changes.
- Validation results.
- Known risks.
- Commit hash if committed.
- Recommended next phase.

The report MUST explicitly state whether behavior, UX, API, and prompt text were preserved.
