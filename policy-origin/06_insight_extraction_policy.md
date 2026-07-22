# Insight Extraction Policy

## Status

Accepted

## Purpose

Insight Extraction converts validation and interview outputs into durable project learning. It stores what the user can act on, not full AI conversation logs.

## Insight Sources

- Persona Validation feedback
- Persona Interview summaries
- purchase-intent changes
- repeated objections across Personas
- contradictions between Personas
- user-provided project updates during interview

## Insight Object

```json
{
  "id": "",
  "projectId": "",
  "sourceType": "validation | interview | synthesis",
  "personaIds": [],
  "claim": "",
  "evidence": [],
  "impact": "low | medium | high",
  "confidence": "low | medium | high",
  "recommendedAction": "",
  "status": "new | accepted | dismissed | implemented"
}
```

## Extraction Rules

- Store concise insights, not raw transcripts by default.
- Keep evidence references to the validation or interview summary that produced the insight.
- Separate a Persona opinion from a project fact.
- Merge duplicate insights only when they express the same actionable claim.
- Preserve disagreement when Personas conflict; disagreement is often the useful insight.

## Ranking Rules

Rank insights higher when they:

- appear across multiple distinct Personas;
- block purchase/use intent;
- reveal a missing Project Summary fact;
- suggest a low-cost project improvement;
- contradict the user's original assumption.

## Output After Interview

Each completed interview must produce:

- Interview Summary;
- 1-5 Insight candidates;
- purchase-intent delta;
- strongest remaining objection;
- recommended next project edit or validation question.
