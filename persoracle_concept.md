# Persoracle - Service Concept Summary

# Vision

Persoracle는 AI를 이용해 아이디어를 "사람의 관점"에서 검증하는 서비스이다.

기존 AI는 아이디어를 개선하거나 생성하는 데 집중한다.

Persoracle는 그 이후 단계인

> "실제 고객이라면 어떻게 생각할까?"

를 검증하는 것을 목표로 한다.

즉,

Hypora가 아이디어를 구조화하는 서비스라면,

Persoracle는 구조화된 아이디어를 다양한 Persona의 관점에서 검증하는 서비스이다.

---

# Core User Flow

## 1. Project Creation

사용자는 자신의 아이디어를 입력한다.

입력 예시

- 서비스 소개
- 랜딩페이지 문구
- 기획서
- 프로젝트 요약
- MVP 설명

AI는 이를 분석하여 Project Summary를 생성한다.

이 Summary는 이후 모든 기능의 기준(Context)이 된다.

---

## 2. Persona Recommendation

AI는 Project Summary를 분석하여

Persona Library에서 가장 적합한 Persona를 추천한다.

예시

- Startup CTO
- College Student
- Working Mom
- Freelancer
- Early Adopter

기본적으로 3~5개의 Persona를 추천한다.

사용자는

- Persona 선택
- Persona 일부 수정(Edit)

을 수행할 수 있다.

Persona를 처음부터 만드는 것은 기본 UX가 아니다.

---

## 3. Persona Validation

추천된 Persona들은

각자의 Goal

Pain Point

Decision Model

Behavior

Communication Style

을 기반으로

프로젝트에 대한 의견을 제공한다.

예시

- 구매 의향
- 구매하지 않는 이유
- 가장 큰 우려
- 개선 제안
- 경쟁 서비스와의 비교

중요한 점은

모든 Persona는 서로 다른 의견을 가져야 한다.

---

## 4. Persona Interview

사용자는

특정 Persona가 남긴 의견이 궁금하면

1:1 Interview를 시작할 수 있다.

예시

Startup CTO

↓

"왜 구매하지 않으시나요?"

↓

Persona와 심층 인터뷰

Persoracle Chat은 일반 AI Chat이 아니다.

Persona Interview는

Validation 결과에 대한 Follow-up Interview이다.

---

## 5. Insight Extraction

Interview가 종료되면

AI는

- Interview Summary
- 핵심 Insight
- 구매 의향 변화
- 추천 개선사항

을 생성한다.

이 결과는 프로젝트에 자동 저장된다.

---

# Persona Architecture

Persoracle의 Persona는 Prompt가 아니다.

Persona는 하나의 AI Agent이다.

모든 Persona는 동일한 구조를 가진다.

Persona

├── Identity

├── Background

├── Goal

├── Pain Points

├── Decision Model

├── Behavior

├── Communication Style

├── AI Memory

└── Hidden Cognitive Bias

Persona는 일관된 성격을 유지하며

사용자에게 맞춰 성격이 바뀌지 않는다.

---

# Persona Lifecycle

Base Persona

↓

Project Persona (Edit)

↓

Custom Persona

↓

Community Validation

↓

Base Persona

처음에는 약 40~50개의 Base Persona를 제공한다.

사용자는

추천 Persona를 일부 수정(Edit)할 수 있다.

Library에 없는 Persona가 필요한 경우

Custom Persona를 생성할 수 있다.

생성된 Persona는 익명화되어 서버에 수집되며

향후 Community Validation을 거쳐

Base Persona로 승격될 수 있다.

---

# Persona Policy

Persona는 프로필이 아니라

"의사결정 엔진"

이다.

중요한 것은

- Goal
- Pain
- Decision Model
- Behavior

이며

나이, 성별보다

어떻게 구매를 결정하는지가 더 중요하다.

---

# Persona Interview Policy

Interview는

다음 Context만 유지한다.

- Persona Object
- Project Summary
- Conversation Summary
- Recent Messages
- Persona State

긴 대화는 자동으로 Summary로 압축한다.

Persona는

성격은 변하지 않지만

Opinion은 변경될 수 있다.

예시

"가격이 비싸다."

↓

학생 할인 제공

↓

"그 조건이라면 구매를 고려한다."

---

# Token Optimization

Persoracle는 실시간 AI 서비스이므로

토큰 비용을 최소화한다.

원칙

- Persona는 JSON Object 사용
- Project는 Summary만 사용
- 최근 대화만 유지
- 오래된 대화는 자동 요약
- 전체 Chat History 저장 금지
- Insight 중심 저장

---

# Long-term Vision

Persoracle의 핵심 자산은 AI 모델이 아니다.

Persoracle의 핵심 자산은

**Persona Graph**

이다.

시간이 지날수록

- Persona Library
- Persona Quality
- Persona Behavior
- Persona Knowledge

가 지속적으로 축적된다.

Persoracle는 단순한 AI Chat이 아니라

"시장과 고객을 시뮬레이션하는 Persona Intelligence Platform"

으로 발전하는 것을 목표로 한다.

---

# Relationship with Hypora

Hypora

↓

아이디어를 구조화한다.

↓

Persoracle

↓

아이디어를 사람의 관점에서 검증한다.

향후에는

Hypora에서 프로젝트를 생성하면

바로 Persoracle에서 Persona Validation을 수행할 수 있도록 자연스럽게 통합할 예정이다.