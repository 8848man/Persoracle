# Validation and Interview Spec

## Policy Sources

- Validation: [`../../policy-origin/05_persona_validation_policy.md`](../../policy-origin/05_persona_validation_policy.md)
- Interview: [`../../policy-origin/03_persona_interview_policy.md`](../../policy-origin/03_persona_interview_policy.md)
- Insights: [`../../policy-origin/06_insight_extraction_policy.md`](../../policy-origin/06_insight_extraction_policy.md)

## Validation Behavior

Validation input:

- Project Summary
- selected Persona Objects
- user edits/patches

Validation output per Persona:

- verdict
- intent
- top adoption reasons
- top rejection reasons
- biggest unanswered question
- improvement suggestion
- confidence

## Interview Behavior

Interview must start from:

- Project Summary
- Persona Object
- Validation Result
- Persona Initial Opinion

Interview context uses:

- Conversation Summary
- Recent Messages
- Persona State

## Completion Outputs

When interview closes, store:

- Interview Summary
- Insight candidates
- purchase-intent delta
- strongest remaining objection
- final Persona State

## Failure Cases

- no Project Summary exists;
- selected Persona has incomplete required layers;
- interview requested without validation result and not marked preview;
- AI output does not cite project facts or stated assumptions.
