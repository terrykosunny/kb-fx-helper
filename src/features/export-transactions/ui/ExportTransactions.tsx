import { transactionsToCsv } from '../lib/transactionsToCsv'
import type { Transaction } from '@/entities/transaction'
import { Button } from '@/shared/ui'

type ExportTransactionsProps = {
  items: Transaction[]
}

export function ExportTransactions({ items }: ExportTransactionsProps) {
  return (
    <div className="flex flex-wrap gap-2 print:hidden">
      <Button
        type="button"
        className="bg-kb-brown hover:bg-kb-brown/90"
        disabled={items.length === 0}
        onClick={() => {
          const csv = transactionsToCsv(items)
          const blob = new Blob([`\uFEFF${csv}`], {
            type: 'text/csv;charset=utf-8',
          })
          const url = URL.createObjectURL(blob)
          const anchor = document.createElement('a')
          anchor.href = url
          anchor.download = `fx-transactions-${Date.now()}.csv`
          anchor.click()
          URL.revokeObjectURL(url)
        }}
      >
        CSV 내보내기
      </Button>
      <Button
        type="button"
        className="!bg-white !text-kb-dark ring-1 ring-black/25 hover:!bg-black/[0.06] disabled:!text-kb-dark/40 dark:!bg-transparent dark:!text-white dark:ring-white/20 dark:hover:!bg-white/10 dark:disabled:!text-white/40"
        disabled={items.length === 0}
        onClick={() => window.print()}
      >
        인쇄
      </Button>
    </div>
  )
}
