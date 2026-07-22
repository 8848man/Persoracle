# Persoracle Signal Lab MVP v1

## Scope

This is a static, login-free MVP for validating the Persoracle Signal Lab product flow.

It runs entirely in the browser:

- landing page entry;
- workspace project list and project creation;
- project brief creation;
- structured/narrative project input mode toggle;
- example brief presets for empty project fields;
- local AI sync filter that aligns narrative input with structured fields;
- local Project Summary generation;
- project-level step flow: Define, Personas, Results, Interview / Memo;
- 3-5 recommended preset Personas using the approved image assets;
- full Persona library browsing in a dialog;
- simulated Persona Validation;
- local insight extraction;
- follow-up Persona Interview preview;
- decision memo capture;
- Korean/English UI language toggle;
- export and reset of local workspace data.

Optional local AI mode is available through `server.js`. It keeps the Gemini API key on a localhost-only Node proxy and never sends the key to browser JavaScript.

When the local proxy is running with a Gemini key, AI mode powers narrative sync, Project Summary generation, Persona recommendation, Persona Validation, follow-up Persona Interview replies, and interview summary/insight extraction. If the proxy or provider is unavailable, the MVP falls back to deterministic local logic.

Persona detail dialogs include a project-specific Detailed info field. Recommended Personas receive an auto-generated detail draft when the field is empty; user-entered details are never overwritten. Auto drafts should read like realistic fictional people or situations, such as a band leader looking for rehearsal space or a local space owner with idle off-hours, rather than generic evaluation copy. This context is sent into AI recommendation, validation, interview replies, and interview summaries, and local fallback feedback also uses it when shaping objections and next questions.

Recommended preset Personas are materialized as project-local Persona instances. The preset ID, canonical name, and avatar asset stay stable, while the project stores an instance ID and plausible human display name generated from age band and gender presentation. Validation, insights, and interviews use the instance display name; the canonical preset name remains available as the base archetype.

## Storage

The app uses `localStorage` key:

```text
persoracle.signalLab.mvp.v1
```

No server, account, or network call is required.

## Language

The MVP supports English and Korean. The selected language is stored with workspace preferences and is applied to static UI labels, toasts, progress states, generated summaries, validation display text, interview preview replies, and memo/insight labels.

Preset Persona IDs and canonical Persona names remain stable across languages so saved validation results keep the same references.

## Project Input Modes

The Define step supports two input modes:

- Structured: direct fields for target audience, problem, solution, pricing, and alternative.
- Narrative: project title plus freeform description.

Narrative mode uses a local deterministic sync filter to populate the structured fields before summary generation. This is an MVP stand-in for a future AI filtering API.

Empty project fields include localized example placeholders. The Define step also provides a Use example action that fills only missing fields; generating a summary on a completely empty project applies the same example preset before generation.

## Open

For deterministic local-only mode, open this file in a browser:

```text
MVP_v1/index.html
```

For Gemini-powered local AI mode:

Run the local helper script:

```text
MVP_v1\run-local.cmd
```

or:

```text
powershell -NoProfile -ExecutionPolicy Bypass -File MVP_v1\run-local.ps1
```

The script creates `MVP_v1/.env.local` from the example template if needed, prompts for the Gemini key when it is missing, keeps `GEMINI_MODEL=gemini-2.5-flash`, and starts the localhost proxy.

Open:

```text
http://127.0.0.1:4173
```

Useful options:

```text
MVP_v1\run-local.cmd -Open
MVP_v1\run-local.cmd -Port 4174
MVP_v1\run-local.cmd -Check -NoPrompt
```

Do not put the Gemini key in `index.html`, `app.js`, localStorage, or exported workspace JSON.

## Gemini Troubleshooting

If the browser console shows `502 (Bad Gateway)` for `/api/ai/persona-interview` or another `/api/ai/*` endpoint, the local proxy reached its AI boundary but Gemini did not return a usable response.

Check the response body in DevTools Network or the `run-local.cmd` terminal output. The local proxy reports:

- `gemini_network_error`: local machine could not reach Gemini.
- `gemini_provider_error`: Gemini returned an error such as invalid key, disabled API, quota, model access, or request rejection.
- `invalid_gemini_json`: Gemini responded, but not as parseable JSON. The proxy requests structured JSON with a response schema and also attempts to recover fenced JSON, embedded JSON, and minor trailing-comma issues before falling back.
- `empty_gemini_response`: Gemini returned no candidate text, often because generation was blocked or stopped before producing content.
- `missing_gemini_api_key`: `.env.local` has no usable key.

The app falls back to deterministic local logic when this happens, but the console can still show the failed AI request.

## Current Limitation

When opened as a file, validation and interview responses are deterministic local simulations. When served through `server.js`, Project Summary, narrative-to-structured sync, Persona recommendation, Persona Validation, Persona Interview replies, and interview summary/insight extraction use the local Gemini proxy when available, with deterministic fallback.

Interview close-and-summarize stores durable summary data in the active project's `interviewSummaries` array and creates a derived insight in `insights`. Raw live interview messages stay in the open dialog session only and are not persisted.

When backend implementation begins, replace the local simulation boundaries in `app.js` with API calls while preserving the same UI states: skeleton for passive loading, progress for active validation, and dialogs for focused review/interview flows.
