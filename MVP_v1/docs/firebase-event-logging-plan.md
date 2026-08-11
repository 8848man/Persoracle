# Firebase Event Logging Plan

Date: 2026-08-06

## 1. 목적

이 문서는 Persoracle MVP v1에 Firebase 기반 이벤트 로깅 시스템을 도입하기 위한 구축 방안이다.

목표는 다음과 같다.

- 사용자의 실제 사용 흐름을 제품 관점에서 추적한다.
- 어떤 단계에서 이탈하거나 막히는지 파악한다.
- 크레딧, AI 요청, 페르소나 선택, 프로젝트 작성 흐름을 계측한다.
- 로그인 없는 MVP 구조를 유지하면서도 최소한의 사용자 단위 연속성을 확보한다.
- 이후 사용자 계정 기반 시스템으로 확장 가능한 이벤트 경계를 만든다.

이 문서는 설계 문서이며, 아직 구현 완료 상태를 의미하지 않는다.

## 2. 현재 상태 요약

현재 코드 기준으로 확인된 사항:

1. Firebase는 이미 브라우저에서 사용 중이다.
   - 파일: `MVP_v1/src/shared/services/credit-request-service.js`
   - 현재 용도: 크레딧 요청을 Firestore에 기록
   - 사용 방식: Firebase Web SDK + Anonymous Auth + Firestore

2. Firebase 프로젝트 정보가 이미 연결되어 있다.
   - projectId: `persoracle-credit-request`
   - measurementId: `G-GG0VCHERHJ`

3. 앱은 로그인 없는 브라우저 기반 MVP다.
   - 주요 상태 저장: `localStorage`
   - 브라우저 기반 bucket id 사용
   - 파일: `MVP_v1/src/shared/services/api-client.js`

4. 현재 사용자 연속성을 표현하는 식별자가 이미 존재한다.
   - `x-persoracle-user-id` 헤더
   - 브라우저 저장 bucket id
   - 이 값은 보안상 강한 사용자 인증 식별자는 아니지만, MVP 수준 이벤트 연속성에는 활용 가능하다.

5. Vercel 호스팅 구조를 사용 중이다.
   - 이벤트 로깅은 Firebase Hosting이 아니라도 Firebase Web SDK를 통해 동작 가능하다.

## 3. 권장 방향

### 결론

Persoracle MVP v1의 이벤트 로깅은 다음 구조를 권장한다.

1. **Firestore-first**
   - 제품 이벤트의 기본 저장소는 Firestore로 둔다.
   - 이유: 현재 Firebase 연동 방식과 가장 잘 맞고, 커스텀 필드 조회가 쉽다.

2. **Firebase Analytics는 선택적 보조 계층**
   - 고수준 퍼널, 페이지 진입, 세션 규모 확인 용도로만 사용한다.
   - 이유: Analytics만으로는 Persoracle 특화 이벤트를 제품 디버깅 관점에서 보기가 불편하다.

3. **중요 이벤트만 로깅**
   - 클릭, 완료, 실패, 경계 전환, 요청/응답 중심
   - 키 입력, 자유 텍스트 원문, 과도한 세부 행동은 로깅하지 않는다.

즉, MVP 기준 추천 아키텍처는:

- **Firestore = 신뢰 가능한 제품 이벤트 로그**
- **Analytics = 선택적 집계 퍼널**

## 4. 아키텍처 원칙

이벤트 로깅 시스템은 반드시 아래 원칙을 따른다.

### 4.1 UI를 막지 않는다

- 이벤트 전송 실패로 UI 동작이 실패하면 안 된다.
- 이벤트 로깅은 항상 fire-and-forget 이어야 한다.
- 로깅 실패는 콘솔 경고 또는 무시로 처리한다.

### 4.2 자유 입력 원문을 저장하지 않는다

절대 저장하지 말 것:

- 프로젝트 서술 원문
- 메모 원문
- 인터뷰 원문
- 크레딧 요청 note 원문
- 이메일 주소
- Gemini 응답 원문
- API 키

저장 가능한 대체값:

- 문자열 길이
- 존재 여부
- 개수
- 상태값
- enum

### 4.3 현재 MVP의 bucket id를 사용자 continuity key로 사용한다

- 현재는 `apiClient.getCreditBucketId()` 값을 사용자 연속성 식별자로 사용한다.
- 이 값은 보안 식별자가 아니라 분석 continuity key다.
- 추후 로그인 시스템 도입 시 `userId`를 추가하고 `bucketId`는 fallback으로 남긴다.

### 4.4 이벤트는 제품 경계 단위로 정의한다

- 화면 진입
- 프로젝트 생성/삭제
- 요약 생성 요청/성공/실패
- 페르소나 선택
- 검증 실행
- 인터뷰 시작/요약
- 크레딧 제한 발생
- 크레딧 요청 제출

### 4.5 이벤트명은 안정적으로 관리한다

- 이벤트명은 상수로 관리한다.
- 코드 곳곳에 문자열 하드코딩 금지.
- 버전 필드를 둬서 미래 스키마 변경에 대비한다.

## 5. 권장 시스템 구성

## 5.1 클라이언트 계층

추가 권장 파일:

- `MVP_v1/src/shared/services/firebase-client.js`
- `MVP_v1/src/shared/services/event-logger.js`
- `MVP_v1/src/shared/constants/event-catalog.js`

역할:

### `firebase-client.js`

- Firebase app 초기화 공통화
- 기존 `credit-request-service.js`와 이벤트 로거가 같이 사용
- app name 분리 가능

### `event-catalog.js`

- 이벤트명 상수 관리
- 카테고리/버전/critical 여부 정의

### `event-logger.js`

- 이벤트 로깅 전용 경계
- payload 정규화
- 공통 컨텍스트 주입
- Firestore 전송
- 필요 시 Analytics 동시 전송

## 5.2 Firebase 구성

같은 Firebase 프로젝트를 우선 재사용한다.

초기 권장:

- Firebase project: `persoracle-credit-request`
- Auth: Anonymous Auth 사용
- Firestore: 이벤트 컬렉션 추가
- Analytics: 선택적 사용
- App Check: hosted production에서 활성화 권장

## 5.3 권장 컬렉션

권장 컬렉션명:

```text
eventLogs_v1
```

이유:

- credit request collection과 목적 분리
- 스키마 버전이 명확함
- 향후 `eventLogs_v2` 마이그레이션 가능

## 6. 이벤트 문서 스키마

권장 Firestore 문서 형태:

```json
{
  "eventName": "project_created",
  "eventVersion": 1,
  "category": "project",
  "source": "mvp_v1_web",
  "occurredAt": "2026-08-06T12:34:56.000Z",
  "receivedAt": "<serverTimestamp>",
  "environment": "production",
  "appVersion": "0.4.2",
  "language": "ko",
  "view": "workspace",
  "step": "define",
  "sessionId": "session-uuid",
  "bucketId": "browser-abc123",
  "projectId": "PRJ-001",
  "personaId": "",
  "requestId": "",
  "status": "success",
  "props": {
    "selectedPersonaCount": 4,
    "hasNarrative": true,
    "remainingCredits": 12
  },
  "expireAt": "<timestamp for TTL>"
}
```

## 필수 필드

- `eventName`
- `eventVersion`
- `category`
- `occurredAt`
- `receivedAt`
- `environment`
- `appVersion`
- `language`
- `sessionId`
- `bucketId`

## 선택 필드

- `view`
- `step`
- `projectId`
- `personaId`
- `requestId`
- `status`
- `props`

## 금지 필드

- `contactEmail`
- `note`
- `projectNarrative`
- `memoContent`
- `interviewMessage`
- `geminiPrompt`
- `geminiRawResponse`

## 7. 권장 식별자 전략

## 7.1 bucketId

기존 `apiClient.getCreditBucketId()` 재사용.

용도:

- 같은 브라우저 사용자 흐름 연결
- 크레딧 이벤트와 제품 이벤트 연결

## 7.2 sessionId

추가 권장:

- 탭/세션 단위 session id 생성
- `sessionStorage`에 저장

예시 키:

```text
persoracle.signalLab.mvp.v1.sessionId
```

## 7.3 projectId

- 기존 project id 재사용
- 실제 프로젝트 이름은 로깅하지 않는다

## 7.4 personaId

- preset id 또는 persona instance id 사용
- display name은 로깅하지 않는다

## 8. 이벤트 카테고리와 카탈로그

아래는 Phase 1 기준 권장 이벤트 목록이다.

## 8.1 App / Session

- `app_opened`
- `landing_enter_clicked`
- `workspace_opened`
- `language_changed`
- `export_clicked`
- `reset_confirmed`
- `motion_toggled`

## 8.2 Project

- `project_created`
- `project_opened`
- `project_deleted`
- `project_example_filled`
- `project_input_mode_changed`

권장 props:

- `mode`
- `projectCount`
- `hasExistingSummary`

## 8.3 Define / Summary

- `project_sync_requested`
- `project_sync_completed`
- `project_sync_failed`
- `project_summary_requested`
- `project_summary_completed`
- `project_summary_failed`

권장 props:

- `hasNarrative`
- `filledFieldCount`
- `usedAi`
- `remainingCredits`

## 8.4 Persona

- `persona_recommend_requested`
- `persona_recommend_completed`
- `persona_selected`
- `persona_removed`
- `persona_library_opened`
- `persona_custom_created`
- `persona_patch_saved`

권장 props:

- `selectedPersonaCount`
- `personaSource`
- `isCustom`

## 8.5 Results

- `validation_requested`
- `validation_completed`
- `validation_failed`
- `result_interview_opened`

권장 props:

- `selectedPersonaCount`
- `feedbackCount`
- `averageScore`
- `usedAi`

## 8.6 Interview / Memo

- `interview_started`
- `interview_question_sent`
- `interview_summary_requested`
- `interview_summary_completed`
- `memo_saved`
- `insights_cleared`

주의:

- 질문/메모 원문 저장 금지
- 대신 길이, 존재 여부, 카운트만 저장

권장 props:

- `questionLength`
- `memoLength`
- `messageCount`

## 8.7 Credits

- `credit_dialog_opened`
- `credit_status_loaded`
- `credit_limit_hit`
- `credit_request_submitted`
- `credit_request_failed`

권장 props:

- `remainingCredits`
- `dailyRefillTarget`
- `action`
- `required`

## 9. Analytics 병행 사용 방안

Firebase Analytics는 아래 범위까지만 권장한다.

- `app_opened`
- `workspace_opened`
- `project_created`
- `project_summary_completed`
- `validation_completed`
- `credit_limit_hit`

이유:

- 대시보드에서 퍼널 확인이 쉬움
- MAU/세션 흐름 확인 가능

단점:

- 커스텀 payload 조회가 제품 디버깅용으로는 불편함
- ad blocker, consent, browser policy 영향 가능

따라서 MVP 기준 우선순위는:

1. Firestore 이벤트 로그 구축
2. 이후 필요하면 Analytics 추가

## 10. 구현 권장 방식

## 10.1 이벤트 로거 인터페이스

권장 API:

```js
eventLogger.track("project_created", {
  category: "project",
  projectId,
  props: {
    projectCount
  }
});
```

권장 메서드:

- `track(eventName, payload = {})`
- `trackView(view, payload = {})`
- `trackAiAction(action, status, payload = {})`
- `flush()` (선택)

## 10.2 공통 컨텍스트 자동 주입

이벤트마다 호출 코드에서 매번 넣지 말고 자동 주입:

- `appVersion`
- `language`
- `bucketId`
- `sessionId`
- `view`
- `step`
- `environment`

## 10.3 전송 규칙

- batch queue 사용 권장
- debounce 또는 idle flush 권장
- unload 시 best-effort flush
- 실패 시 재시도는 짧게만 수행
- 실패 때문에 UI를 막지 않음

## 10.4 샘플링 규칙

고빈도 이벤트는 반드시 샘플링 또는 축약한다.

샘플링/축약 대상:

- 인터뷰 질문 전송
- 반복 열기/닫기
- 매우 짧은 시간 내 연속 이벤트

샘플링 없이 항상 기록할 이벤트:

- project created
- project deleted
- summary completed
- validation completed
- credit limit hit
- credit request submitted

## 11. 통합 지점

우선 통합 권장 파일:

- `MVP_v1/src/app/runtime.js`
- `MVP_v1/src/features/project/services/project-workflow.js`
- `MVP_v1/src/features/personas/services/persona-workflow.js`
- `MVP_v1/src/features/results/services/results-workflow.js`
- `MVP_v1/src/features/interview/services/interview-workflow.js`
- `MVP_v1/src/shared/services/credit-request-service.js`

### runtime.js

적합한 이벤트:

- 앱 오픈
- 뷰 전환
- 언어 변경
- 크레딧 다이얼로그 열기
- export/reset

### project-workflow.js

적합한 이벤트:

- input mode 변경
- example fill
- sync 요청/완료

### persona-workflow.js

적합한 이벤트:

- 추천 요청
- 선택/제거
- 라이브러리 열기
- custom persona 생성

### results-workflow.js

적합한 이벤트:

- validation 요청/완료/실패
- result -> interview 전환

### interview-workflow.js

적합한 이벤트:

- 질문 전송
- 요약 요청/완료
- memo 저장

### credit-request-service.js

적합한 이벤트:

- credit_request_submitted
- credit_request_failed

주의:

- 이 파일은 이미 Firebase를 쓰므로, 이벤트 로거와 Firebase bootstrap을 공유하도록 리팩토링하는 편이 좋다.

## 12. Firestore 보안 규칙 권장안

이벤트 컬렉션은 클라이언트 쓰기 전용으로 시작한다.

원칙:

- 익명 인증된 사용자만 create 허용
- read/update/delete는 클라이언트에서 금지
- 허용 필드 화이트리스트 적용
- 문자열 길이 제한
- `props` 내부도 제한된 구조만 허용
- App Check 활성화 권장

권장 방향:

```text
allow create only
allow read: false
allow update: false
allow delete: false
```

## 13. TTL 및 운영 정책

권장 TTL:

- `eventLogs_v1`: 90일

권장 이유:

- MVP 분석에는 최근 데이터가 중요
- Firestore 비용 관리 필요

추천 필드:

- `expireAt`

## 14. 쿼리와 인덱스

우선 필요한 조회 패턴:

1. 최근 전체 이벤트
2. eventName별 추이
3. bucketId별 흐름
4. projectId별 흐름
5. credit_limit_hit 이후 행동 추적

권장 인덱스:

- `eventName + occurredAt desc`
- `bucketId + occurredAt desc`
- `projectId + occurredAt desc`
- `category + occurredAt desc`

## 15. 단계별 구축 계획

## Phase 1. Foundation

범위:

- Firebase bootstrap 공통화
- event logger service 추가
- event catalog 추가
- Firestore 컬렉션/룰 준비

완료 조건:

- 클라이언트에서 `track()` 호출 가능
- UI 동작과 분리된 비차단 전송 구조 확보

## Phase 2. Core Product Events

범위:

- app / workspace / project / define / summary 이벤트

완료 조건:

- project 생성부터 summary 생성까지 이벤트 흐름 확인 가능

## Phase 3. Persona / Results / Interview

범위:

- persona 선택
- validation
- interview
- memo

완료 조건:

- 핵심 검증 플로우 전체 추적 가능

## Phase 4. Credits / Failure Logging

범위:

- insufficient credits
- credit dialog
- credit request
- AI 실패 상태 이벤트

완료 조건:

- 사용 막힘 지점을 데이터로 확인 가능

## Phase 5. Analytics / Dashboard / Export

범위:

- Analytics 선택 도입
- BigQuery export 검토
- 운영용 대시보드 정리

완료 조건:

- 제품 운영 지표와 디버그 로그를 분리해서 볼 수 있음

## 16. 구현 시 절대 금지

- 자유 서술 원문 저장
- 인터뷰 원문 저장
- 메모 원문 저장
- 이메일 저장을 일반 이벤트 로그에 섞기
- 키 입력마다 이벤트 전송
- 이벤트 실패를 사용자 에러로 노출
- Firebase rules 없이 production write 오픈

## 17. 최종 권장안 요약

Persoracle MVP v1의 이벤트 로깅은 다음 순서가 가장 적합하다.

1. 현재 Firebase 프로젝트를 재사용한다.
2. Firestore에 `eventLogs_v1` 컬렉션을 만든다.
3. Anonymous Auth + App Check + create-only rules를 적용한다.
4. `bucketId + sessionId + projectId` 기반으로 제품 이벤트를 기록한다.
5. 자유 입력 원문은 저장하지 않는다.
6. 먼저 Firestore-first로 구축하고, Analytics는 나중에 보조로 붙인다.

이 방식은 현재 코드 구조와 가장 잘 맞고, 구현 복잡도 대비 제품 가치를 빠르게 얻을 수 있다.
