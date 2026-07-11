import { useState } from 'react'
import { AddTransaction } from '@/features/add-transaction'
import { ExportTransactions } from '@/features/export-transactions'
import { SearchTransaction } from '@/features/search-transaction'
import type { Transaction } from '@/entities/transaction'

export function TransactionHistoryPanel() {
  const [items, setItems] = useState<Transaction[]>([])

  return (
    <section className="panel print-area">
      <header className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="panel-title">거래 기록</h2>
          <p className="panel-desc">
            환전 거래를 추가하고 통화·메모로 검색합니다.
          </p>
        </div>
        <ExportTransactions items={items} />
      </header>
      <div className="space-y-4">
        <div className="print:hidden">
          <AddTransaction
            onAdd={(transaction) => {
              setItems((prev) => [transaction, ...prev])
            }}
          />
        </div>
        <SearchTransaction items={items} />
      </div>
    </section>
  )
}
