# Persona Policy Original Draft

Archived on 2026-07-21 when the canonical policy moved to `policy-origin/02_persona_policy.md`.

---

# Persona Policy

## Status

Accepted

---

# Purpose

Persoracle의 Persona는 단순한 프로필(Profile)이 아니라, 실제 사람처럼 사고하고 판단하며 대화할 수 있는 **AI Persona Agent**를 정의한다.

모든 Persona는 동일한 데이터 구조를 가지며, 프로젝트 컨텍스트에 따라 일부 속성이 수정될 수 있다.

---

# Design Principles

## 1. Persona is an Object

Persona는 단순 Prompt가 아니다.

Persona는 하나의 독립적인 Domain Object이며, 모든 AI 응답은 Persona Object를 기반으로 생성된다.

```text
Persona
    ↓
AI Reasoning
    ↓
Conversation
```

---

## 2. Persona is Reusable

하나의 Persona는 여러 프로젝트에서 재사용될 수 있다.

예시

- Startup CTO
- College Student
- Working Mom
- Early Adopter

---

## 3. Persona is Editable

사용자는 Persona를 새로 만드는 것이 아니라,
기본 Persona(Base Persona)의 일부 속성을 수정(Edit)할 수 있다.

```text
Base Persona
        +
User Patch
        ↓
Project Persona
```

이를 통해

- 빠른 UX
- 일관된 품질
- 높은 재사용성

을 동시에 확보한다.

---

## 4. Persona is Evolvable

Library에 없는 Persona가 필요한 경우 사용자는 Custom Persona를 생성할 수 있다.

생성된 Persona는 익명화된 형태로 서버에 수집되며,
운영자의 검토를 거쳐 향후 Persona Library에 편입될 수 있다.

---

# Persona Lifecycle

```text
Base Persona
        │
        ├── Edit
        │      ↓
        │ Project Persona
        │
        └── Create Persona
               ↓
        Custom Persona
               ↓
     Community Validation
               ↓
        Base Persona
```

---

# Persona Layers

Persona는 아래의 Layer로 구성된다.

## Layer 1. Identity

기본적인 프로필 정보.

### Editable

Yes

### Fields

- Name
- Age
- Occupation
- Country
- Company Size
- Family Status

---

## Layer 2. Background

Persona의 배경과 경험.

### Editable

Yes

### Fields

- Career
- Education
- Technical Level
- Lifestyle
- Income Level
- Daily Workflow

---

## Layer 3. Goal

Persona가 이루고 싶은 목표.

### Editable

Yes

### Examples

- 시간을 절약하고 싶다.
- 돈을 절약하고 싶다.
- 생산성을 높이고 싶다.
- 취업하고 싶다.
- 아이 교육을 잘하고 싶다.

AI는 항상 Goal을 우선적으로 고려하여 판단한다.

---

## Layer 4. Pain Points

현재 겪고 있는 문제.

### Editable

Yes

### Examples

- 시간이 부족하다.
- 기존 툴이 불편하다.
- 가격이 부담된다.
- 새로운 서비스를 신뢰하지 못한다.

---

## Layer 5. Decision Model

Persona의 구매 및 의사결정 방식.

### Editable

Yes

### Fields

Decision Priority

예시

1. Price
2. Ease of Use
3. Reviews
4. Brand
5. Features

추가 속성

- Price Sensitivity
- Risk Tolerance
- Innovation Adoption
- Brand Trust
- Switching Cost

Persoracle에서 가장 중요한 Layer이다.

---

## Layer 6. Behavior

실제 행동 패턴.

### Editable

Partially

### Examples

- Product Hunt에서 신제품을 찾는다.
- 유튜브 리뷰를 먼저 본다.
- 무료 체험을 선호한다.
- 결제 전 여러 서비스를 비교한다.

---

## Layer 7. Communication Style

대화 스타일.

### Editable

Yes

### Examples

- Friendly
- Skeptical
- Logical
- Emotional
- Direct
- Concise
- Detailed

동일한 의견이라도 Persona마다 다른 말투를 만들기 위한 Layer이다.

---

## Layer 8. AI Memory

Persona가 이미 경험했다고 가정하는 정보.

### Editable

No

### Examples

- Notion 사용 경험
- Slack 사용 경험
- Cursor 사용 경험
- AI 서비스 경험

대화의 일관성을 유지하기 위한 Memory Layer이다.

---

## Hidden Layer. Cognitive Bias

사용자에게는 노출되지 않는 내부 Layer.

### Editable

No

### Examples

- Loss Aversion
- Status Quo Bias
- Novelty Seeking
- Confirmation Bias
- Social Proof Dependency

AI가 실제 사람처럼 편향된 판단을 하기 위한 내부 데이터이다.

---

# Editable Policy

| Layer | Editable |
|--------|----------|
| Identity | ✅ |
| Background | ✅ |
| Goal | ✅ |
| Pain Points | ✅ |
| Decision Model | ✅ |
| Behavior | △ Partial |
| Communication Style | ✅ |
| AI Memory | ❌ |
| Hidden Bias | ❌ |

---

# Persona Types

Persoracle는 다음 네 가지 Persona 유형을 가진다.

## Base Persona

운영팀이 관리하는 공식 Persona.

예시

- Startup CTO
- College Student
- Working Mom

---

## Project Persona

Base Persona에 프로젝트별 수정 사항이 반영된 Persona.

```text
Base Persona

+

User Edit

↓

Project Persona
```

Project 내부에서만 사용된다.

---

## Custom Persona

Library에 존재하지 않는 Persona.

사용자가 AI를 통해 생성한다.

예시

- AI 스타트업 CTO
- 병원 구매 담당자
- 게임 스트리머

---

## Community Persona

Custom Persona 중 활용도가 높고 검증을 거친 Persona.

운영자의 검토 후 Base Persona로 승격될 수 있다.

---

# Internal Representation

Persona는 Prompt가 아니라 구조화된 데이터이다.

```json
{
  "identity": {},
  "background": {},
  "goal": [],
  "painPoints": [],
  "decisionModel": {},
  "behavior": [],
  "communicationStyle": {},
  "memory": [],
  "hiddenBias": {}
}
```

AI는 이 데이터를 기반으로 추론을 수행한다.

---

# Future Extensions

향후 Persona는 단순 채팅을 넘어 다양한 Agent 역할을 수행한다.

예시

- Customer Interview
- Purchase Decision
- Focus Group Discussion
- Voting
- Product Comparison
- Pricing Feedback
- Landing Page Review

모든 기능은 동일한 Persona Object를 기반으로 동작한다.

---

# Core Philosophy

Persoracle의 핵심 자산은 AI 모델이 아니다.

Persoracle의 핵심 자산은 지속적으로 진화하는 **Persona Graph**이며,
모든 Persona는 실제 사람처럼 사고하고 판단하는 AI Agent로 동작해야 한다.
