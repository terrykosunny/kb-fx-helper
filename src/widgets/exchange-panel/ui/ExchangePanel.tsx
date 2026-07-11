import { CalculateExchange } from '@/features/calculate-exchange'

export function ExchangePanel() {
  return (
    <section className="panel">
      <header className="mb-4">
        <h2 className="panel-title">환전 계산</h2>
        <p className="panel-desc">
          스프레드·우대율을 반영한 적용환율과 원화 환산액을 계산합니다.
        </p>
      </header>
      <CalculateExchange />
    </section>
  )
}
