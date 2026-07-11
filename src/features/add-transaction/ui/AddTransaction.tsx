import { useState } from 'react'
import { CURRENCIES } from '@/entities/currency'
import { createTransaction } from '@/entities/transaction'
import type { Transaction } from '@/entities/transaction'
import { sideLabel } from '@/shared/config'
import type { CurrencyCode, TradeSide } from '@/shared/config'
import { Button, Input } from '@/shared/ui'

type AddTransactionProps = {
  onAdd: (transaction: Transaction) => void
}

export function AddTransaction({ onAdd }: AddTransactionProps) {
  const [currency, setCurrency] = useState<CurrencyCode>('USD')
  const [side, setSide] = useState<TradeSide>('buy')
  const [foreignAmount, setForeignAmount] = useState('')
  const [appliedRate, setAppliedRate] = useState('')
  const [krwAmount, setKrwAmount] = useState('')
  const [memo, setMemo] = useState('')

  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault()
        const foreign = Number(foreignAmount)
        const rate = Number(appliedRate)
        const krw = Number(krwAmount)
        if (![foreign, rate, krw].every(Number.isFinite) || foreign <= 0) {
          return
        }
        onAdd(
          createTransaction({
            currency,
            side,
            foreignAmount: foreign,
            appliedRate: rate,
            krwAmount: krw,
            memo,
          }),
        )
        setForeignAmount('')
        setAppliedRate('')
        setKrwAmount('')
        setMemo('')
      }}
    >
      <label className="block space-y-1 text-sm">
        <span className="text-muted">통화</span>
        <select
          className="field"
          value={currency}
          onChange={(event) => setCurrency(event.target.value as CurrencyCode)}
        >
          {CURRENCIES.map((item) => (
            <option key={item.code} value={item.code}>
              {item.code} · {item.name}
            </option>
          ))}
        </select>
      </label>

      <fieldset className="space-y-1 text-sm">
        <legend className="text-muted">거래 방향 (고객 기준)</legend>
        <div className="flex gap-4">
          {(['buy', 'sell'] as const).map((value) => (
            <label key={value} className="flex items-center gap-2">
              <input
                type="radio"
                name="add-side"
                checked={side === value}
                onChange={() => setSide(value)}
              />
              {sideLabel(value)}
            </label>
          ))}
        </div>
      </fieldset>

      <Input
        label="외화 금액"
        type="number"
        min={0}
        value={foreignAmount}
        onChange={(event) => setForeignAmount(event.target.value)}
      />
      <Input
        label="적용환율"
        type="number"
        min={0}
        step="0.01"
        value={appliedRate}
        onChange={(event) => setAppliedRate(event.target.value)}
      />
      <Input
        label="원화 금액"
        type="number"
        min={0}
        value={krwAmount}
        onChange={(event) => setKrwAmount(event.target.value)}
      />
      <Input
        label="메모"
        type="text"
        placeholder="예: 여행 환전"
        value={memo}
        onChange={(event) => setMemo(event.target.value)}
      />
      <Button type="submit">기록 추가</Button>
    </form>
  )
}
