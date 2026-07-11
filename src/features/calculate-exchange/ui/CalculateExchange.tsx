import { useMemo, useState } from 'react'
import { CURRENCIES, getCurrency } from '@/entities/currency'
import { calcAppliedRate, calcKrwAmount } from '@/entities/rate'
import { defaultSpreadPercent, sideLabel } from '@/shared/config'
import type { CurrencyCode, TradeSide } from '@/shared/config'
import { fetchExchangeRate } from '@/shared/api'
import {
  formatKrw,
  formatNumber,
  formatRate,
  parseExchangeInputs,
  sanitizeDecimalInput,
} from '@/shared/lib'
import { Button, Input } from '@/shared/ui'

export function CalculateExchange() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD')
  const [side, setSide] = useState<TradeSide>('buy')
  const [foreignAmount, setForeignAmount] = useState('100')
  const [baseRate, setBaseRate] = useState('1350')
  const [spreadPercent, setSpreadPercent] = useState(() =>
    String(defaultSpreadPercent('USD', 'cash')),
  )
  const [preferencePercent, setPreferencePercent] = useState('0')
  const [rateStatus, setRateStatus] = useState<string | null>(null)
  const [loadingRate, setLoadingRate] = useState(false)

  const parsed = useMemo(
    () =>
      parseExchangeInputs({
        baseRate,
        foreignAmount,
        spreadPercent,
        preferencePercent,
      }),
    [baseRate, foreignAmount, preferencePercent, spreadPercent],
  )

  const result = useMemo(() => {
    if (!parsed.ok) return null
    const appliedRate = calcAppliedRate({
      baseRate: parsed.baseRate,
      spreadRate: parsed.spreadRate,
      preferenceRate: parsed.preferenceRate,
      side,
    })
    const quoteUnit = getCurrency(currency).quoteUnit
    const krwAmount = calcKrwAmount({
      foreignAmount: parsed.foreignAmount,
      appliedRate,
      quoteUnit,
    })
    return { appliedRate, krwAmount, quoteUnit }
  }, [currency, parsed, side])

  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault()
      }}
    >
      <label className="block space-y-1 text-sm">
        <span className="text-muted">통화</span>
        <select
          className="field"
          value={currency}
          onChange={(event) => {
            const code = event.target.value as CurrencyCode
            setCurrency(code)
            setSpreadPercent(String(defaultSpreadPercent(code, 'cash')))
          }}
        >
          {CURRENCIES.map((item) => (
            <option key={item.code} value={item.code}>
              {item.code} · {item.name}
              {item.quoteUnit === 100 ? ' (100단위)' : ''}
            </option>
          ))}
        </select>
      </label>

      <fieldset className="space-y-1 text-sm">
        <legend className="text-muted">거래 방향 (고객 기준)</legend>
        <div className="flex flex-wrap gap-4">
          {(['buy', 'sell'] as const).map((value) => (
            <label key={value} className="flex items-center gap-2">
              <input
                type="radio"
                name="side"
                checked={side === value}
                onChange={() => setSide(value)}
              />
              현찰 {sideLabel(value)}
            </label>
          ))}
        </div>
      </fieldset>

      <Input
        label="외화 금액"
        inputMode="decimal"
        value={foreignAmount}
        onChange={(event) =>
          setForeignAmount(sanitizeDecimalInput(event.target.value))
        }
      />
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
        <div className="flex-1">
          <Input
            label={
              getCurrency(currency).quoteUnit === 100
                ? '매매기준율 (100엔당)'
                : '매매기준율'
            }
            inputMode="decimal"
            value={baseRate}
            onChange={(event) =>
              setBaseRate(sanitizeDecimalInput(event.target.value))
            }
          />
        </div>
        <Button
          type="button"
          className="shrink-0"
          disabled={loadingRate}
          onClick={() => {
            void (async () => {
              setLoadingRate(true)
              setRateStatus(null)
              try {
                const quote = await fetchExchangeRate(currency)
                setBaseRate(String(quote.baseRate))
                setRateStatus(
                  `실시간 환율 반영 · ${new Date(quote.fetchedAt).toLocaleString('ko-KR')}`,
                )
              } catch (error) {
                setRateStatus(
                  error instanceof Error
                    ? error.message
                    : '환율을 불러오지 못했습니다.',
                )
              } finally {
                setLoadingRate(false)
              }
            })()
          }}
        >
          {loadingRate ? '조회 중…' : '실시간 환율'}
        </Button>
      </div>
      {rateStatus ? (
        <p className="text-xs text-muted">{rateStatus}</p>
      ) : null}

      <Input
        label="현찰 스프레드율 (%)"
        inputMode="decimal"
        value={spreadPercent}
        onChange={(event) =>
          setSpreadPercent(sanitizeDecimalInput(event.target.value))
        }
      />
      <Input
        label="우대율 (0~100%)"
        inputMode="decimal"
        value={preferencePercent}
        onChange={(event) =>
          setPreferencePercent(sanitizeDecimalInput(event.target.value))
        }
      />

      <div className="result-box space-y-1 text-sm">
        {result && parsed.ok ? (
          <>
            {parsed.preferenceClamped ? (
              <p className="text-xs text-amber-700 dark:text-amber-300">
                우대율은 0~100%로 제한하여 계산했습니다.
              </p>
            ) : null}
            <p>
              적용환율: <strong>{formatRate(result.appliedRate)}</strong>
              {result.quoteUnit === 100 ? ' (100엔당)' : ''}
            </p>
            <p>
              원화 금액: <strong>{formatKrw(result.krwAmount)}</strong>
            </p>
            <p className="text-xs text-muted">
              외화 {formatNumber(parsed.foreignAmount)} · 현찰 {sideLabel(side)}
              {result.quoteUnit === 100
                ? ` · 단위환산 ${formatNumber(parsed.foreignAmount / 100)}×`
                : ''}
            </p>
          </>
        ) : (
          <p className="text-muted">
            {parsed.ok ? '입력값을 확인해 주세요.' : parsed.message}
          </p>
        )}
      </div>
    </form>
  )
}
