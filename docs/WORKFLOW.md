# 표준 Workflow — AI 협업 파이프라인

우리 팀이 AI와 함께 일하는 **표준 작업 흐름**입니다. (5주차 “표준 Workflow”)

## 파이프라인

```
기획(PRD) → 아키텍처 → Rules → TDD(entities/shared) → 조립(features↑) → CodeRabbit → (배포)
```

### 1. 기획 (PRD)

- 무료 AI 또는 Cursor Ask로 요구사항을 정리한다.
- 결과를 `docs/PRD.md`에 남긴다. (기능 범위·계산 규칙·성공 기준)

### 2. 아키텍처 설계

- FSD 레이어/슬라이스 목록과 의존 규칙을 확정한다.
- `docs/ARCHITECTURE.md`에 기록한다.
- 의존 방향: `app → pages → widgets → features → entities → shared`

### 3. 표준 Rules 작성·공유

- `.cursor/rules/*.mdc`에 팀 규칙을 둔다.
  - `00-architecture.mdc` — FSD 공통 (alwaysApply)
  - `10-domain-fx.mdc` — 외환 도메인 계산
  - `20-ui.mdc` — 컴포넌트/UI
  - `30-testing.mdc` — TDD·회귀 테스트
- Rules는 저장소에 커밋해 팀원·Agent가 동일 기준으로 작업하게 한다.

### 4. 엔티티·공용 순수 함수 + 테스트 (TDD)

- `entities`, `shared/lib`부터 구현한다.
- 순수 함수는 **테스트 먼저** 작성하고 Vitest로 검증한다.
- 채점 시나리오(우대율·스프레드·JPY 100단위·원화 반올림 등)는 회귀 테스트로 유지한다.

### 5. 조립

- 하위 → 상위 순서로 UI를 쌓는다.
  1. `features` (단일 사용자 시나리오)
  2. `widgets` (패널 조립)
  3. `pages` (화면 조합)
  4. `app` (셸·전역 설정)
- 슬라이스 외부 import는 `index.ts` public API만 사용한다.

### 6. 코드리뷰

- 기능 단위로 PR을 연다.
- **CodeRabbit** 자동 리뷰(`.coderabbit.yaml`)를 확인하고 피드백을 반영한다. (가산점)
- PR 본문에는 변경 레이어·테스트 결과를 요약한다.

### 7. (선택) 배포

- Vercel 등으로 미리보기/배포한다.
- 배포 전 `npm run build` · `npm run test` 통과를 확인한다.

## Phase 2 (가산점)

5. **기능 확장** — 해외송금 탭, 실시간 환율 API, CSV/인쇄, 다크모드·반응형  
6. **조직·협업** — CodeRabbit, MCP(filesystem·context7), Custom Mode(계획/구현/리뷰), Vitest  
   → 상세 [COLLABORATION.md](./COLLABORATION.md)

## 체크리스트 (기능 1개 기준)

- [ ] PRD·아키텍처에 해당 기능이 반영됨
- [ ] Rules 위반 없이 올바른 레이어에 배치됨
- [ ] 도메인 순수 함수 + 회귀 테스트 통과
- [ ] features → widgets → pages 순으로 조립됨
- [ ] CodeRabbit 피드백 반영

## 관련 문서

- [PRD.md](./PRD.md)
- [ARCHITECTURE.md](./ARCHITECTURE.md)
- [prompts.md](./prompts.md)
- [MCP.md](./MCP.md)
- [CUSTOM_MODE.md](./CUSTOM_MODE.md)
