# 2-2. 조직·협업 심화

이 문서는 CodeRabbit · MCP · Custom Mode · Vitest 구성을 한곳에 정리한다.

## 1. CodeRabbit 코드리뷰

| 항목 | 위치 |
|------|------|
| 설정 | [`.coderabbit.yaml`](../.coderabbit.yaml) |
| PR 템플릿 | [`.github/PULL_REQUEST_TEMPLATE.md`](../.github/PULL_REQUEST_TEMPLATE.md) |

### 사용 방법

1. GitHub에 저장소를 푸시한다.
2. [CodeRabbit](https://coderabbit.ai)에서 저장소를 연결한다.
3. **기능 단위 브랜치**에서 PR을 연다. (예: `feat/remittance-fee`)
4. CodeRabbit이 `.coderabbit.yaml`의 `path_instructions`에 따라 자동 리뷰한다.

### 리뷰 초점 (yaml 요약)

- `entities/**` — 순수 함수, 테스트·회귀 시나리오 유지
- `shared/**` — 상위 레이어 import 금지
- `features/**` — 금액 포맷은 `shared/lib`만
- 전역 — FSD 의존 방향 · public API만

## 2. MCP Server 표준 공유

→ [MCP.md](./MCP.md)

- `filesystem` — 워크스페이스 파일
- `context7` — 라이브러리 문서

## 3. Custom Mode (계획 / 구현 / 리뷰)

→ [CUSTOM_MODE.md](./CUSTOM_MODE.md)

| 모드 | 목적 |
|------|------|
| KB FX · 계획 | 범위·슬라이스·테스트 초안 |
| KB FX · 구현 | TDD + FSD 구현 |
| KB FX · 리뷰 | PR 전 자가 리뷰 |

## 4. Vitest (TDD)

```bash
npm run test
```

| 영역 | 테스트 예시 |
|------|-------------|
| 환전 | `entities/rate/lib/applyRate.test.ts`, `grading.scenarios.test.ts` |
| 송금 | `entities/remittance/lib/calcRemittance.test.ts` |
| 입력 검증 | `shared/lib/parseInput.test.ts` |
| API | `shared/api/exchangeRateClient.test.ts` |

규칙: `.cursor/rules/30-testing.mdc` — 순수 함수는 테스트 먼저, 채점 시나리오는 회귀로 유지.
