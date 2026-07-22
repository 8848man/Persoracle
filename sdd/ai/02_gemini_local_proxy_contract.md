# Gemini Local Proxy Contract

## Status

MVP v1 local AI adapter.

## Provider Choice

- Provider: Google Gemini API.
- MVP model code: `gemini-2.5-flash`.
- User-facing product shorthand may say Gemini Flash 2.5, but implementation must use the provider model code above.

## Security Boundary

The Gemini API key must never be embedded in frontend code, HTML, localStorage, exported workspace JSON, or committed files.

Local MVP execution uses `MVP_v1/server.js`:

- binds to `127.0.0.1`;
- reads `GEMINI_API_KEY` from `.env.local` or process environment;
- allows only localhost browser origins;
- does not return the key to the browser;
- does not log prompts, responses, or credentials;
- serves the static MVP and the approved Persona image asset path.

`.env.local` is ignored by `.gitignore`. `.env.local.example` may be committed because it contains only placeholder values.

## Local API Surface

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/health` | Check local proxy status, model, and whether a key is loaded |
| POST | `/api/ai/project-sync` | Convert narrative project input into structured fields |
| POST | `/api/ai/project-summary` | Generate Project Summary JSON |
| POST | `/api/ai/persona-recommend` | Recommend 3-5 Personas from the local Persona library |
| POST | `/api/ai/persona-validation` | Generate Persona Validation feedback for selected Personas |
| POST | `/api/ai/persona-interview` | Generate a follow-up Persona Interview reply |
| POST | `/api/ai/interview-summary` | Summarize an interview and extract an insight candidate |

## Request Rules

Project sync input:

```json
{
  "lang": "ko",
  "narrative": "..."
}
```

Project summary input:

```json
{
  "lang": "ko",
  "project": {
    "name": "",
    "audience": "",
    "problem": "",
    "solution": "",
    "pricing": "",
    "alternative": ""
  }
}
```

Persona recommendation input:

```json
{
  "lang": "ko",
  "count": 5,
  "project": {},
  "personas": []
}
```

Persona recommendation output may include `detailedInfoSuggestions`, an array of `{ personaId, detailedInfo }` objects. These drafts should describe realistic fictional people or situations grounded in the project concept, such as a band leader seeking rehearsal space or a local owner monetizing idle space. The frontend may use these as editable drafts only when the corresponding Persona detail field is empty or still contains an older auto-generated draft.

Persona validation input:

```json
{
  "lang": "ko",
  "project": {},
  "personas": []
}
```

Persona payloads may include `detailedInfo`, which is user-provided project-specific Persona context. The AI adapter must treat it as concrete situational context and integrate it when relevant, rather than treating the Persona as only a generic preset.

Persona interview input:

```json
{
  "lang": "ko",
  "project": {},
  "persona": {},
  "feedback": {},
  "messages": []
}
```

Interview summary input:

```json
{
  "lang": "ko",
  "project": {},
  "persona": {},
  "feedback": {},
  "messages": []
}
```

## Response Rules

The local proxy requests JSON output from Gemini and parses the model response before returning it to the app.

Each Gemini call should set `responseMimeType` to `application/json` and provide a `responseSchema` for the endpoint-specific output shape. The parser should still defensively recover valid JSON from fenced code blocks or surrounding text before treating the provider response as invalid.

If Gemini is unavailable, missing a key, times out, or returns invalid JSON, the frontend must fall back to deterministic local MVP logic rather than blocking the user.

## Replacement Path

Production implementation should move this adapter into the backend AI provider module and keep the same security invariant: frontend code calls Persoracle backend APIs, never Gemini directly.
