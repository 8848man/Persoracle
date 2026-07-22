# AI Context Contract

## Purpose

Defines the compact context packets sent to AI calls. Full project documents and full chat history are excluded by default.

## Project Summary Generation Packet

Input:

- raw user project text

Output:

- Project Summary object described in `policy-origin/04_project_context_policy.md`

## Persona Recommendation Packet

Input:

- Project Summary
- Persona Library metadata

Output:

- 3-5 recommended Persona IDs
- reason for each recommendation
- diversity rationale

## Persona Validation Packet

Input:

- Project Summary
- Persona Object

Output:

- Persona Feedback object

## Persona Interview Packet

Input:

- Persona Object
- Project Summary
- Validation Result
- Persona Initial Opinion
- Conversation Summary
- Recent Messages
- Persona State

Output:

- Persona reply
- updated Persona State
- optional Insight candidates
- compression-needed flag

## AI Boundary Rules

- Do not pass full raw chat history by default.
- Do not expose hiddenBias to the user interface.
- Do not ask the model to invent project facts.
- Keep hidden reasoning out of stored artifacts.
- AI provider calls happen only in a backend AI adapter or the MVP localhost proxy described in `02_gemini_local_proxy_contract.md`.
- Frontend code must call Persoracle-owned APIs, never model providers directly.

## Streaming and Jobs

AI tasks that may exceed normal request latency should expose progress through backend-controlled status or event streams. The event stream may contain user-visible partial text, progress, and failure status, but never hidden reasoning or provider raw traces.
