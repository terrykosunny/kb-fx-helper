import { useState } from 'react'
import { ExchangePanel } from '@/widgets/exchange-panel'
import { RemittancePanel } from '@/widgets/remittance-panel'
import { TransactionHistoryPanel } from '@/widgets/transaction-history-panel'

type CalcTab = 'exchange' | 'remittance'

export function DashboardPage() {
  const [tab, setTab] = useState<CalcTab>('exchange')

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-4 print:hidden">
        <div
          className="flex flex-wrap gap-2 rounded-xl bg-black/5 p-1 dark:bg-white/10"
          role="tablist"
          aria-label="계산기 종류"
        >
          <TabButton
            active={tab === 'exchange'}
            onClick={() => setTab('exchange')}
          >
            환전 계산
          </TabButton>
          <TabButton
            active={tab === 'remittance'}
            onClick={() => setTab('remittance')}
          >
            해외송금 비용
          </TabButton>
        </div>
        {tab === 'exchange' ? <ExchangePanel /> : <RemittancePanel />}
      </div>
      <TransactionHistoryPanel />
    </div>
  )
}

function TabButton({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: string
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      className={`min-h-10 flex-1 rounded-lg px-3 py-2 text-sm font-medium transition ${
        active
          ? 'bg-white text-kb-dark shadow-sm dark:bg-kb-dark dark:text-kb-yellow'
          : 'text-black/55 hover:text-black dark:text-white/60 dark:hover:text-white'
      }`}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
