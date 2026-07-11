import { CalculateRemittance } from '@/features/calculate-remittance'

export function RemittancePanel() {
  return (
    <section className="panel">
      <header className="mb-4">
        <h2 className="panel-title">해외송금 비용 계산</h2>
        <p className="panel-desc">
          전신환매도율 · 송금수수료 · 전신료를 합산한 총 출금액을 계산합니다.
        </p>
      </header>
      <CalculateRemittance />
    </section>
  )
}
