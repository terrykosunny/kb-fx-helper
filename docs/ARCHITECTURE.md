# Architecture — FSD

> Phase 1 Step 1 · 설계 산출물

## 1. 기술 스택

| 구분 | 선택 |
|------|------|
| 앱 | React 19 + TypeScript |
| 빌드 | Vite |
| 스타일 | Tailwind CSS v4 |
| 테스트 | Vitest |
| 구조 | Feature-Sliced Design |

프로젝트는 저장소 루트에 `kb-fx-helper` 패키지명으로 생성됨  
(`npm create vite@latest` → React-TS → Tailwind 설정 완료).

## 2. 레이어 정의

| 레이어 | 역할 | 허용 import |
|--------|------|-------------|
| `app` | 앱 셸, 전역 레이아웃 | pages 이하 |
| `pages` | 화면(라우트) 조합 | widgets 이하 |
| `widgets` | 독립 UI 패널 | features 이하 |
| `features` | 사용자 시나리오 1개 | entities 이하 |
| `entities` | 도메인 모델·순수 계산 | shared |
| `shared` | UI 키트·유틸·설정·API | (상위 금지) |

## 3. 의존 규칙

```
app → pages → widgets → features → entities → shared
```

1. **상위 → 하위만** import. 역방향 금지.
2. **동일 레이어 슬라이스 간 import 금지.** (필요 시 하위로 로직 내리거나 public API 재설계)
3. 슬라이스 외부에서는 **`index.ts` public API만** 사용.
4. 환율·금액 계산은 `entities` / `shared/lib` 순수 함수. UI에 공식 하드코딩 금지.
5. 금액 표시는 `shared/lib` 포맷 유틸만 사용.

## 4. 슬라이스 목록

```
src/
├── app/                              # App 셸
├── pages/
│   └── dashboard/                    # 대시보드 페이지
├── widgets/
│   ├── exchange-panel/               # 환전 위젯
│   ├── remittance-panel/             # 해외송금 위젯 (Phase 2)
│   └── transaction-history-panel/    # 거래 기록 위젯
├── features/
│   ├── calculate-exchange/           # 환전 계산
│   ├── calculate-remittance/         # 해외송금 계산 (Phase 2)
│   ├── add-transaction/              # 기록 추가
│   ├── search-transaction/           # 기록 검색
│   └── export-transactions/          # CSV·인쇄 (Phase 2)
├── entities/
│   ├── currency/                     # 통화 모델·단위
│   ├── rate/                         # 적용환율·환산 순수 함수
│   ├── remittance/                   # 송금 수수료·수취액 (Phase 2)
│   └── transaction/                  # 거래 기록 모델
└── shared/
    ├── lib/                          # 반올림·포맷·테마
    ├── ui/                           # Button, Input
    ├── config/                       # 스프레드·TradeSide
    └── api/                          # 실시간 환율 API (Phase 2)
```

## 5. 조립 관계

```
App
└── DashboardPage
    ├── ExchangePanel
    │   └── CalculateExchange
    └── TransactionHistoryPanel
        ├── AddTransaction
        └── SearchTransaction
```

구현 순서(Workflow Step 4~5):  
`shared/lib` · `entities` (TDD) → `features` → `widgets` → `pages` → `app`

## 6. Public API 예시

```
entities/rate/
├── lib/applyRate.ts
├── lib/toKrw.ts
└── index.ts          ← export { applyRate, toKrw, ... }

features/calculate-exchange/
├── ui/CalculateExchange.tsx
└── index.ts          ← export { CalculateExchange }
```

✅ `import { applyRate } from '@/entities/rate'`  
❌ `import { applyRate } from '@/entities/rate/lib/applyRate'`

## 7. 경로 별칭

- `@/*` → `src/*` (Vite `resolve.alias` + `tsconfig` paths)

## 8. 관련 산출물

- 요구사항: [PRD.md](./PRD.md)
- 작업 흐름: [WORKFLOW.md](./WORKFLOW.md)
- Cursor Rules: `.cursor/rules/00~30-*.mdc`
