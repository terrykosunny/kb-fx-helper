import type { Transaction } from '@/entities/transaction'
import { sideLabel } from '@/shared/config'

/** 거래 기록을 CSV 문자열로 직렬화 (BOM 없음) */
export function transactionsToCsv(items: Transaction[]): string {
  const header = [
    'id',
    'currency',
    'side',
    'sideLabel',
    'foreignAmount',
    'appliedRate',
    'krwAmount',
    'memo',
    'createdAt',
  ]
  const lines = items.map((item) =>
    [
      item.id,
      item.currency,
      item.side,
      sideLabel(item.side),
      item.foreignAmount,
      item.appliedRate,
      item.krwAmount,
      csvEscape(item.memo),
      item.createdAt,
    ].join(','),
  )
  return [header.join(','), ...lines].join('\n')
}

function csvEscape(value: string): string {
  if (/[",\n]/.test(value)) {
    return `"${value.replaceAll('"', '""')}"`
  }
  return value
}
