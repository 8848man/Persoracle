# Persona Interview Policy Original Draft

Archived on 2026-07-21 when the canonical policy moved to `policy-origin/03_persona_interview_policy.md`.

---

# Persona Interview Policy

## Status

Accepted

---

# Purpose

Persona Interview는 프로젝트 검증 과정에서 생성된 Persona와 사용자가 1:1 심층 인터뷰를 진행할 수 있는 기능이다.

일반적인 AI Chat과 달리, Persona Interview는 특정 Persona의 의견을 더 깊게 탐색하기 위한 **Follow-up Interview**를 목적으로 한다.

---

# Design Philosophy

## Persona Interview is NOT AI Chat

Persoracle는 ChatGPT와 같은 범용 AI Chat을 제공하지 않는다.

모든 대화는 특정 프로젝트와 특정 Persona를 중심으로 진행된다.

```text
Project
    ↓
Persona Validation
    ↓
Persona Feedback
    ↓
Persona Interview
```

사용자는 검증 결과를 본 뒤,

> "왜 그렇게 생각했나요?"

를 질문하는 경험을 하게 된다.

---

## Persona is Persistent

대화 중에도 Persona의 성격은 변하지 않는다.

다음 정보는 항상 유지된다.

- Goal
- Pain Points
- Decision Model
- Cognitive Bias
- Communication Style

Persona는 사용자를 만족시키기 위해 의견을 바꾸지 않는다.

---

## Opinion Can Change

Persona의 성격은 변하지 않지만,
프로젝트 정보가 변경되면 의견은 달라질 수 있다.

예시

초기 의견

> 가격이 비싸서 구매하지 않겠습니다.

↓

사용자

> 학생에게는 평생 무료입니다.

↓

변경된 의견

> 그 조건이라면 구매를 고려할 수 있습니다.

Decision Model은 동일하지만,
Input이 변경되었기 때문에 결과가 달라진 것이다.

---

# Interview Flow

```text
Project

↓

AI Validation

↓

Persona Feedback

↓

Open Interview

↓

1:1 Conversation

↓

Interview Summary

↓

Project Insights
```

---

# Initial Context

채팅은 빈 상태에서 시작하지 않는다.

Interview 시작 시 AI는 다음 Context를 가진다.

- Persona
- Project Summary
- Validation Result
- Persona Initial Opinion

예시

```text
26세 취업 준비생

초기 의견

- 가격이 부담됩니다.
- 경쟁 서비스와 차별점이 부족합니다.

궁금한 점을 자유롭게 질문해보세요.
```

---

# Context Policy

AI는 다음 데이터만 기억한다.

```text
Persona Object

+

Project Summary

+

Conversation Summary

+

Recent Messages
```

전체 프로젝트 문서나 전체 대화를 매번 전달하지 않는다.

---

# Conversation Window

최근 대화만 유지한다.

기본 정책

- 최근 10~15개의 Message 유지
- 오래된 Message는 자동 요약

---

# Conversation Compression

대화가 길어질 경우 AI는 자동으로 Summary를 생성한다.

예시

```text
Conversation Summary

- 사용자는 학생 할인 정책을 설명하였다.
- Persona는 무료 체험을 중요하게 생각한다.
- 구매 의향은 기존보다 상승하였다.
```

Summary 생성 이후

오래된 Message는 Context에서 제거한다.

이를 통해 Context Size를 일정하게 유지한다.

---

# Persona State

Interview 동안 Persona는 상태(State)를 가진다.

예시

```yaml
trust: 35

interest: 70

understanding: 50

purchase_intent: 20

skepticism: 80
```

대화를 통해 변경 가능한 값

- Trust
- Interest
- Understanding
- Purchase Intent

변경되지 않는 값

- Goal
- Decision Model
- Personality
- Cognitive Bias

Persona는 설득될 수 있지만,
성격이 바뀌지는 않는다.

---

# Insight Extraction

Interview 중 새로운 Insight가 발견되면
AI는 자동으로 추출한다.

예시

```text
Insight

학생 할인은 구매 가능성을 크게 높인다.
```

Insight는 Project Insight에 저장된다.

---

# Interview Summary

Interview 종료 시 AI는 Summary를 생성한다.

예시

```text
Interview Summary

Persona

26세 취업 준비생

구매 의향

★★★☆☆

중요하게 생각하는 것

- 학생 할인
- 무료 체험
- 실제 후기

추천 개선사항

- 학생 할인 추가
- 후기 제공
- 가격 정책 개선
```

Summary는 프로젝트에 저장된다.

전체 대화를 저장하지 않는다.

---

# Token Optimization Policy

Persona Interview는 실시간 AI 기능이므로
토큰 사용량을 최소화하는 것을 기본 원칙으로 한다.

## Rule 1. Persona JSON

Persona는 Prompt가 아니라 JSON Object를 사용한다.

```text
Persona Object

↓

Reasoning
```

긴 자연어 Prompt를 반복하지 않는다.

---

## Rule 2. Project Summary Only

전체 프로젝트 문서를 전달하지 않는다.

항상 AI가 생성한 Summary만 사용한다.

```text
Project

↓

AI Summary

↓

Conversation
```

---

## Rule 3. Sliding Window

최근 Message만 유지한다.

기본 정책

- 최근 10~15 Message

이전 대화는 Summary로 대체한다.

---

## Rule 4. Automatic Compression

Context가 일정 크기를 넘으면

```text
Conversation

↓

Summary

↓

Old Messages Remove
```

자동 압축을 수행한다.

---

## Rule 5. Stateless Reconstruction

AI는 매 요청마다 다음 데이터만 전달받는다.

```text
Persona

+

Project Summary

+

Conversation Summary

+

Recent Messages
```

이 네 개만으로 현재 상태를 복원한다.

---

## Rule 6. Insights instead of Logs

프로젝트에는

전체 Chat History가 아니라

다음 데이터만 저장한다.

- Interview Summary
- Insights
- Persona State

---

# Context Structure

```text
Persona Object
        +
Project Summary
        +
Conversation Summary
        +
Recent Messages
        +
Persona State
```

이 다섯 가지 데이터만 AI에게 전달한다.

---

# Future Extensions

Persona Interview는 향후 다양한 인터뷰 방식으로 확장될 수 있다.

예시

- Customer Interview
- Focus Group
- Purchase Simulation
- Landing Page Review
- Pricing Review
- Competitor Comparison
- Feature Prioritization
- Multi Persona Debate

모든 기능은 동일한 Persona Object를 기반으로 동작한다.

---

# Core Philosophy

Persoracle는 AI와 대화하는 서비스가 아니다.

Persoracle는 **실제 사람처럼 사고하는 Persona와 인터뷰하는 서비스**이다.

모든 대화는 프로젝트 검증을 위한 Insight를 얻는 것이 목적이며,
Persona는 항상 일관된 성격과 의사결정 기준을 유지해야 한다.

토큰 사용량은 지속적으로 최소화하면서도,
대화 품질은 Persona의 상태(State)와 요약(Summary)을 통해 유지한다.
