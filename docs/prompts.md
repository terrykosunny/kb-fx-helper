# 주요 프롬프트 기록

## Phase 1 Step 1 — 기획·설계

> PRD + ARCHITECTURE(레이어/슬라이스/의존 규칙) 작성, Vite React-TS + Tailwind 프로젝트 생성

## 템플릿 생성

> FSD 폴더 구조를 따르는 React + Vite + TypeScript + Tailwind 웹앱 템플릿을 만들어줘.
> 환전 계산기·거래 기록 기능을 가지며, 각 레이어의 빈 슬라이스와 index.ts(public API), 기본 레이아웃만 포함한 템플릿 코드를 만들어줘.
> 상위 레이어는 하위 레이어만 import 하도록 구성해줘.

## 환전 계산 구현 (예정)

```
entities/rate에 스프레드·우대율 적용 순수 함수를 PRD 공식대로 구현하고,
features/calculate-exchange에서 입력값을 받아 결과를 표시해줘.
TDD로 shared/lib·entities/rate 테스트부터 작성해.
FSD public API만 사용하고 상위→하위 의존만 지켜줘.
```

## 거래 기록 구현 (예정)

```
entities/transaction 모델을 기준으로
features/add-transaction·search-transaction을 구현하고
widgets/transaction-history-panel에서 목록을 조립해줘.
상태는 우선 메모리(useState)로 두고, 레이어 경계를 지켜줘.
```
