# Project Context Policy

## Status

Accepted

## Purpose

Project Summary is the canonical compact context for Persona Recommendation, Persona Validation, Persona Interview, and Insight Extraction. It converts a user's raw idea into a stable evaluation object.

## Input Sources

The user may provide:

- service introduction;
- landing page copy;
- planning document;
- project summary;
- MVP description;
- Hypora-exported structured idea, when integration exists.

## Project Summary Fields

```json
{
  "projectId": "",
  "name": "",
  "oneLinePitch": "",
  "targetUsers": [],
  "problem": "",
  "solution": "",
  "coreUseCases": [],
  "valueProposition": [],
  "pricingAssumption": "",
  "competitors": [],
  "differentiation": [],
  "mvpScope": [],
  "unknowns": [],
  "sourceExcerptRefs": []
}
```

## Summary Rules

- Preserve the user's stated intent before improving wording.
- Separate known facts from assumptions.
- Keep enough detail for Persona judgment without passing the full source document into every model call.
- Mark unknowns explicitly instead of hallucinating missing business details.
- Update the summary when the user changes material project facts.

## Context Ownership

Persona outputs must reference Project Summary facts when giving reasons. If a Persona's answer depends on a detail not present in Project Summary or the active interview, it must state that the detail is an assumption.

## Quality Checks

| Check | Pass condition |
|---|---|
| Completeness | Problem, solution, target user, and value proposition are present |
| Compactness | Summary is shorter than the source and usable in repeated AI calls |
| Traceability | Important claims can be tied back to source text or user input |
| Uncertainty | Missing facts are listed as unknowns |
