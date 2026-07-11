## Summary
<!-- 무엇을 / 왜 변경했는지 1~3줄 -->

-

## FSD / 레이어
- [ ] 올바른 레이어·슬라이스에 배치함
- [ ] 상위→하위 import만 사용함
- [ ] public API(`index.ts`)만 외부에 노출함

## 테스트
- [ ] `npm run test` 통과
- [ ] 도메인(환율·송금) 변경 시 Vitest 추가/갱신
- [ ] 채점·회귀 시나리오를 삭제하지 않음

## CodeRabbit
- 기능 단위 PR입니다. `.coderabbit.yaml` 자동 리뷰를 확인·반영하겠습니다.

## Test plan
- [ ] `npm run build`
- [ ] (해당 시) 환전/송금 UI 수동 확인
- [ ] (해당 시) CSV·실시간 환율 확인
