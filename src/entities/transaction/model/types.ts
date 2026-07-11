import type { CurrencyCode, TradeSide } from '@/shared/config'
import { sideLabel } from '@/shared/config'

export type Transaction = {
  id: string
  currency: CurrencyCode
  side: TradeSide
  foreignAmount: number
  appliedRate: number
  krwAmount: number
  memo: string
  createdAt: string
}

export function createTransaction(
  partial: Omit<Transaction, 'id' | 'createdAt'> &
    Partial<Pick<Transaction, 'id' | 'createdAt'>>,
): Transaction {
  return {
    id: partial.id ?? crypto.randomUUID(),
    createdAt: partial.createdAt ?? new Date().toISOString(),
    currency: partial.currency,
    side: partial.side,
    foreignAmount: partial.foreignAmount,
    appliedRate: partial.appliedRate,
    krwAmount: partial.krwAmount,
    memo: partial.memo ?? '',
  }
}

export function filterTransactions(
  items: Transaction[],
  query: string,
): Transaction[] {
  const q = query.trim().toLowerCase()
  if (!q) return items
  return items.filter((item) => {
    return (
      item.currency.toLowerCase().includes(q) ||
      item.memo.toLowerCase().includes(q) ||
      sideLabel(item.side).includes(q)
    )
  })
}

export { sideLabel }
