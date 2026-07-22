# MVP v1 Local Storage Spec

## Status

Draft implementation spec for `MVP_v1/`.

## Purpose

MVP v1 validates the Persoracle Signal Lab flow without login, production backend, database, or required AI provider integration. It is a browser-first prototype that proves the product information architecture and interaction model before production implementation.

MVP v1 also includes an optional localhost-only Gemini proxy for testing AI-assisted project sync and summary generation without exposing the provider key to frontend code.

## Implementation Location

- [`../../MVP_v1/index.html`](../../MVP_v1/index.html)
- [`../../MVP_v1/styles.css`](../../MVP_v1/styles.css)
- [`../../MVP_v1/app.js`](../../MVP_v1/app.js)
- [`../../MVP_v1/server.js`](../../MVP_v1/server.js)

## Storage Contract

The app stores its workspace in browser `localStorage`.

```text
persoracle.signalLab.mvp.v1
```

Stored objects:

- projects;
- active project ID;
- UI view and project step;
- UI language preference;
- project input mode;
- narrative project brief;
- narrative-to-structured sync state;
- localized example brief preset used for empty-field assistance;
- Project Summary;
- selected preset Persona IDs;
- recommended preset Persona IDs;
- recommendation refresh count used to rotate/diversify local recommendations;
- project-local Persona instances keyed by Base Persona ID;
- project-level Persona detailed info, stored internally as Persona patches;
- custom project Personas;
- completed validation runs;
- insight candidates;
- interview summaries.
- decision memos.

## Language Support

MVP v1 supports English and Korean.

- Language preference is stored in `preferences.lang`.
- Supported values are `en` and `ko`.
- Static UI labels, placeholders, toasts, progress stages, generated summaries, validation display text, interview preview replies, and memo/insight labels should follow the selected language.
- Preset Persona role names, contexts, decision summaries, goals, and pain points should be rendered through a localization layer.
- Preset Persona IDs remain language-independent.
- Canonical Persona names remain stable in MVP v1 so saved validation and image references stay readable across languages.
- Existing stored generated text may be rendered through localized display helpers when possible; new generated text uses the active language.

## Flexible Project Input

Planning evaluation score: 9.0/10.

Evaluation dimensions:

| Dimension | Score | Rationale |
|---|---:|---|
| User onboarding fit | 9.5 | Early ideas are often vague, so narrative input lowers friction |
| Policy fit | 9.0 | Project Summary remains the downstream context owner |
| MVP implementation cost | 8.8 | Can be implemented locally without backend changes |
| Future AI replacement path | 9.0 | Local sync filter can be replaced by an API boundary later |
| Data consistency risk | 8.5 | Requires explicit sync state between narrative and structured fields |

Because the average exceeds 8.5, MVP v1 implements both input modes.

Input modes:

- `structured`: user fills title, target audience, problem, solution, pricing, and alternative directly.
- `narrative`: user fills title and freeform project description.

Narrative mode uses a local deterministic sync filter to extract target audience, problem, solution, pricing, and alternative from the narrative. This is an MVP stand-in for future AI filtering. Summary generation must run the sync filter first when the project is in narrative mode.

The Define step exposes localized example placeholders and a Use example action. The action fills only missing project fields and treats the default untitled project name as empty. If there is no generated Project Summary yet, the summary card should keep its fixed component structure visible in a dimmed preview state and place a Generate Summary CTA in the center. Summary generation must not silently fill example data; when the brief is too empty to summarize, the app should show a toast explaining that a problem, solution, or narrative is required.

Active raw interview messages are used for the open dialog session only and should not be persisted as durable history.

When the user closes and summarizes an interview, the durable summary is appended to the active project's `interviewSummaries` array and a derived Insight candidate is appended to `insights`. The close-and-summarize action must show a visible in-progress state using the shared toast style with an indeterminate progress indicator.

Persona detail editing should use user-facing language such as "Detailed info" rather than internal terms like "patch". Recommended Personas may receive an auto-generated detail draft when the field is empty, but user-entered detail must never be overwritten. Auto-generated details should read like realistic fictional people or situations grounded in the project concept, not generic evaluation copy. Legacy or low-quality auto details may be replaced by a newer auto draft. The stored detail must be included in Persona recommendation, validation feedback, follow-up interview, and interview summary context so a project-specific situation can influence the Persona's judgment.

Recommended preset Personas are materialized into project-local Persona instances. Each instance keeps `basePersonaId`, `instanceId`, `displayName`, age band, gender presentation, locale, source, and generated timestamp. UI cards, validation results, insights, and interviews should use `displayName` as the human-facing name while preserving canonical preset ID/name for image mapping, policy traceability, and future backend migration. Instance names may be generated from age band and gender presentation for plausibility, but validation reasoning must not use those demographics as causal evidence.

Preset Persona localization must not mutate the canonical preset object. The app should read localized fields by active language and fall back to the canonical English fields when a translation is missing. AI context packets should use localized role/context/goal/pain text for the active language while preserving stable IDs and canonical names for traceability.

Persona selection has a hard cap of five active Personas per project. Selection, custom creation, and custom-copy attempts beyond that cap must not silently replace an existing Persona. The current dialog should stay open and show the shared limit feedback inside the dialog as well as through the global toast channel.

The Persona recommendation page should keep selected Personas visible even when they were chosen from the full library dialog. `recommendedPersonaIds` may be reordered to put selected Personas first, but it must still keep stable IDs and remain capped to the visible 3-5 panel. Recommendation refresh should show skeleton cards while running.

Custom Personas are project-only objects and should receive an anonymous default visual identity when no custom image is assigned. This keeps them visually distinct from locked preset Personas without implying an approved preset avatar.

## MVP Boundaries

Included:

- landing page entry into workspace;
- workspace project list and project creation;
- project brief form;
- local Project Summary generation;
- project detail step flow: Define, Personas, Results, Interview / Memo;
- structured/narrative project input mode toggle;
- localized example brief presets for empty-field assistance;
- local narrative-to-structured sync filter;
- preset Persona recommendation showing 3-5 Personas by default;
- full Persona library browsing in a dialog;
- Custom Persona creation for project-only use;
- deterministic local Persona Validation simulation;
- deterministic local Persona Interview preview;
- decision memo capture;
- Korean/English language toggle;
- local insight extraction;
- export and reset.

Excluded:

- authentication;
- backend API;
- AI provider calls;
- team workspaces;
- production database;
- payment or account limits;
- community Persona promotion.

Optional local AI mode:

- `MVP_v1/server.js` serves the static app on `127.0.0.1`;
- Gemini provider calls use `gemini-2.5-flash`;
- `GEMINI_API_KEY` is read from `.env.local` or process environment only;
- frontend calls `/api/ai/project-sync` and `/api/ai/project-summary`;
- Persona recommendation, Persona Validation, Persona Interview replies, and interview summary/insight extraction also use the local proxy when available;
- browser code must never contain the provider key;
- local deterministic logic remains the fallback when the proxy is unavailable.

## Replacement Path

When production work begins:

- replace local Project Summary generation with backend summary API;
- move the Gemini adapter from `MVP_v1/server.js` into the backend AI provider module;
- replace local recommendation with Persona recommendation API;
- replace local validation simulation with queued Persona Validation jobs;
- replace local interview preview with stateful Persona Interview API;
- keep Signal Lab UI states: skeleton, determinate progress, focused dialogs, local visible refresh state;
- keep the product IA: landing, workspace, project-level steps;
- move approved Persona assets into the frontend public asset tree while preserving the preset ID to image invariant.

## Validation Checklist

- MVP opens without a build step.
- Local data survives refresh.
- Reset clears only the MVP localStorage key.
- Export downloads the current local workspace as JSON.
- Language choice survives refresh.
- Empty project fields expose localized placeholders and can be filled by the example preset.
- Narrative input syncs into structured fields before summary generation.
- Selected Personas remain limited to 3-5 for validation.
- Persona selection step shows only recommended Personas by default.
- Full Persona library is available through a dialog.
- Preset age band, gender presentation, and image are displayed but not directly editable.
- Custom Persona creation does not mutate the source preset.
