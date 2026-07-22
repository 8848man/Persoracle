# Persona Interview Policy

## Status

Accepted

## Purpose

Persona Interview lets a user ask follow-up questions to a specific Persona after that Persona has produced validation feedback for a project. It is not a general AI chat surface.

## Entry Rule

An interview must start from all of the following:

- Project Summary
- selected Persona Object
- Validation Result for that Persona
- Persona Initial Opinion

If there is no prior validation result, the app should run Persona Validation first or clearly label the session as a preview, not a real follow-up interview.

## Interview Context

Only this context may be sent to the model by default:

```text
Persona Object
+ Project Summary
+ Validation Result
+ Persona Initial Opinion
+ Conversation Summary
+ Recent Messages
+ Persona State
```

Do not send the full project document, full chat history, unrelated user workspace data, or hidden policy text unless a specific task requires it.

## Persona Stability

The Persona's stable traits must not change during interview:

- Goal
- Pain Points
- Decision Model
- Cognitive Bias
- Communication Style baseline

The Persona's opinion may change when the user provides new project facts that alter the inputs to the same decision model.

## Persona State

Interview state tracks temporary evaluation movement:

```yaml
trust: 0-100
interest: 0-100
understanding: 0-100
purchase_intent: 0-100
skepticism: 0-100
```

State values are not personality traits. They are session-level indicators derived from the conversation.

## Conversation Window

Default active context:

- recent 10-15 messages;
- current Conversation Summary;
- current Persona State;
- unresolved user question, if any.

When the active window grows too large or the topic shifts, compress older messages into Conversation Summary and remove them from model context.

## Compression Summary Requirements

Every compressed summary must preserve:

- new project facts provided by the user;
- Persona objections and changed objections;
- stated purchase intent movement;
- explicit conditions that would increase or decrease interest;
- unresolved questions or contradictions.

## Interview Behavior Rules

- The Persona should answer as a realistic evaluator, not as a coach trying to improve the idea by default.
- The Persona may be skeptical, confused, price-sensitive, or uninterested.
- The Persona should explain the decision reason using its own decision model.
- The Persona should not invent project facts absent from Project Summary or user messages.
- The Persona should distinguish "I understand it" from "I would buy it."
- The Persona should avoid claiming to represent all people in its demographic.

## Termination Outputs

When an interview ends, produce and save:

- Interview Summary
- key Insight candidates
- purchase-intent change
- strongest remaining objection
- recommended project improvements
- final Persona State

Do not store full raw chat history as the default project artifact. Store only summaries, insights, and state unless the user explicitly enables transcript retention.

## Failure Conditions

Stop or ask for clarification when:

- the user asks the Persona to abandon its defined decision model;
- the user provides contradictory product facts and asks for a definitive judgment;
- the requested answer would require private information not present in context;
- the model cannot distinguish whether a changed opinion came from new facts or persona drift.
