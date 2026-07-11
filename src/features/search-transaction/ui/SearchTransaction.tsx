import { useMemo, useState } from 'react'
import { filterTransactions, sideLabel } from '@/entities/transaction'
import type { Transaction } from '@/entities/transaction'
import { formatKrw, formatNumber, formatRate } from '@/shared/lib'
import { Input } from '@/shared/ui'

type SearchTransactionProps = {
  items: Transaction[]
}

export function SearchTransaction({ items }: SearchTransactionProps) {
  const [query, setQuery] = useState('')
  const filtered = useMemo(
    () => filterTransactions(items, query),
    [items, query],
  )

  return (
    <div className="space-y-3 border-t border-[var(--border)] pt-4">
      <div className="print:hidden">
        <Input
          label="검색"
          type="search"
          placeholder="통화, 메모, 살 때/팔 때로 검색"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      {filtered.length === 0 ? (
        <p className="result-box text-sm text-muted">
          {items.length === 0
            ? '아직 거래 기록이 없습니다.'
            : '검색 결과가 없습니다.'}
        </p>
      ) : (
        <ul className="space-y-2">
          {filtered.map((item) => (
            <li key={item.id} className="result-box border border-[var(--border)] text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <strong>
                  {item.currency} · {sideLabel(item.side)}
                </strong>
                <span>{formatKrw(item.krwAmount)}</span>
              </div>
              <p className="mt-1 text-muted">
                외화 {formatNumber(item.foreignAmount)} · 적용환율{' '}
                {formatRate(item.appliedRate)}
              </p>
              {item.memo ? <p className="mt-1 opacity-80">{item.memo}</p> : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
