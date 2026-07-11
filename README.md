# KB 외환도우미

은행 외환 창구를 돕는 React 웹앱입니다.  
환전 계산 · 해외송금 · 거래 기록을 FSD 구조로 구현했습니다.

## 배포 (Vercel)

| 구분 | URL |
|------|-----|
| **프로덕션** | https://kb-fx-helper.vercel.app |
| 대시보드 | https://vercel.com/sunny-projects-s/kb-fx-helper |

```bash
npx vercel --prod
```

## 기능

1. **환전 계산기** — 현찰 살 때/팔 때, 스프레드·우대율 반영
2. **해외송금 비용 계산기** — 전신환매도율 + 송금수수료 + 전신료
3. **거래 기록** — 추가 · 검색 · **CSV 내보내기** · 인쇄
4. **실시간 환율 API** · 다크모드 · 반응형

### 2-1. 기능 확장 (가산점)

| 항목 | 구현 |
|------|------|
| 해외송금 비용 계산기 탭 | `widgets/remittance-panel` · 전신환매도 + 구간수수료 + 전신료 |
| 실시간 환율 API | `shared/api` — 기본 [open.er-api.com](https://open.er-api.com) / 선택 [한국수출입은행](https://www.koreaexim.go.kr/site/guide/wise/wise_0203.do) (`VITE_EXIM_AUTH_KEY`) |
| 거래 기록 CSV | `features/export-transactions` |

수출입은행 API를 쓰려면 `.env`에 인증키를 넣습니다.

```bash
# .env
VITE_EXIM_AUTH_KEY=발급받은_인증키
```

키가 없거나 호출 실패 시 무료 API(open.er-api)로 자동 폴백합니다.

### 2-2. 조직·협업 심화 (가산점)

| 항목 | 구현 |
|------|------|
| CodeRabbit | `.coderabbit.yaml` + GitHub PR 자동 리뷰 · `.github/PULL_REQUEST_TEMPLATE.md` |
| MCP 표준 공유 | `.cursor/mcp.json` — `filesystem` · `context7` ([docs/MCP.md](docs/MCP.md)) |
| Custom Mode | 계획 / 구현 / 리뷰 분리 ([docs/CUSTOM_MODE.md](docs/CUSTOM_MODE.md)) |
| Vitest TDD | 환율·송금·경계값·API mock 회귀 테스트 (`npm run test`) |

상세: [docs/COLLABORATION.md](docs/COLLABORATION.md)

## 송금 수수료 기준 (예시)

### 건당 송금수수료 (USD 송금액 기준)

| 송금액 | 수수료 |
|--------|--------|
| ~ $500 | 5,000원 |
| $500 초과 ~ $2,000 | 10,000원 |
| $2,000 초과 ~ $5,000 | 15,000원 |
| $5,000 초과 ~ $20,000 | 20,000원 |
| $20,000 초과 | 25,000원 |

- **전신료(해외):** 8,000원 / 건

### 계산 시나리오

**$3,000 송금 / USD 전신환매도 / 매매기준율 1,320 / 우대 0%**  
(전신환 스프레드 1.0%)

| 항목 | 계산 | 결과 |
|------|------|------|
| 전신환매도 적용환율 | 1,320 × 1.01 | **1,333.20** |
| 원화환산 송금원금 | 3,000 × 1,333.20 | **3,999,600원** |
| 송금수수료 | $2,000 초과 ~ $5,000 구간 | **15,000원** |
| 전신료 | 건당 | **8,000원** |
| **총 출금액** | 3,999,600 + 15,000 + 8,000 | **4,022,600원** |

## 환전 계산식 (요약)

- **살 때:** `매매기준율 × (1 + 스프레드율 × (1 − 우대율))`
- **팔 때:** `매매기준율 × (1 − 스프레드율 × (1 − 우대율))`
- 적용환율은 **소수점 2자리** 반올림 후 원화 계산
- 원화: `반올림(외화금액 ÷ 통화단위 × 적용환율)` (JPY 통화단위 = 100)
- 현찰 스프레드 예시 **1.75%**, 전신환 **1.0%** (입력·설정으로 변경 가능)

## 기술 스택

- React 19 + Vite + TypeScript
- Tailwind CSS v4
- Vitest (단위 테스트 / TDD)
- Feature-Sliced Design (FSD)
- Vercel 배포 · CodeRabbit · 팀 MCP · Custom Mode

## 시작하기

```bash
npm install
npm run dev
```

| 명령 | 설명 |
|------|------|
| `npm run dev` | 개발 서버 |
| `npm run build` | 프로덕션 빌드 |
| `npm run test` | 단위 테스트 |
| `npm run lint` | oxlint |
| `npx vercel --prod` | Vercel 프로덕션 배포 |

## 폴더 구조 (FSD)

```
src/
├── app/          # 앱 셸·전역 설정
├── pages/        # 라우트 단위 페이지
├── widgets/      # 독립 UI 블록
├── features/     # 사용자 시나리오 기능
├── entities/     # 도메인 모델·순수 로직
└── shared/       # 공용 UI·유틸·설정·API
```

의존 방향: `app → pages → widgets → features → entities → shared`  
각 슬라이스는 `index.ts` public API로만 노출합니다.

자세한 설계는 [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), 요구사항은 [docs/PRD.md](docs/PRD.md), 작업 흐름은 [docs/WORKFLOW.md](docs/WORKFLOW.md)를 참고하세요.
