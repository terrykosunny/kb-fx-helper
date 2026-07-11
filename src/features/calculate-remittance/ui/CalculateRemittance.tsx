import { useMemo, useState } from 'react'
import { CURRENCIES, getCurrency } from '@/entities/currency'
import { calcAppliedRate } from '@/entities/rate'
import { calcOutboundRemittance } from '@/entities/remittance'
import { WIRE_FEE_KRW, defaultSpreadPercent } from '@/shared/config'
import type { CurrencyCode } from '@/shared/config'
import { fetchExchangeRate } from '@/shared/api'
import {
  formatKrw,
  formatNumber,
  formatRate,
  parseRemittanceInputs,
  sanitizeDecimalInput,
} from '@/shared/lib'
import { Button, Input } from '@/shared/ui'

/**
 * 해외송금 계산기
 * - 전신환매도(고객이 외화 구매) + 전신환 스프레드
 * - 송금수수료 구간표 + 전신료
 */
export function CalculateRemittance() {
  const [currency, setCurrency] = useState<CurrencyCode>('USD')
  const [foreignAmount, setForeignAmount] = useState('3000')
  const [baseRate, setBaseRate] = useState('1320')
  const [spreadPercent, setSpreadPercent] = useState(() =>
    String(defaultSpreadPercent('USD', 'tt')),
  )
  const [preferencePercent, setPreferencePercent] = useState('0')
  const [rateStatus, setRateStatus] = useState<string | null>(null)
  const [loadingRate, setLoadingRate] = useState(false)

  const parsed = useMemo(
    () =>
      parseRemittanceInputs({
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
      side: 'buy',
    })
    const remittance = calcOutboundRemittance({
      foreignAmount: parsed.foreignAmount,
      appliedRate,
      quoteUnit: getCurrency(currency).quoteUnit,
    })
    return { appliedRate, ...remittance }
  }, [currency, parsed])

  return (
    <form
      className="space-y-3"
      onSubmit={(event) => {
        event.preventDefault()
      }}
    >
      <label className="block space-y-1 text-sm">
        <span className="text-muted">수취 통화</span>
        <select
          className="field"
          value={currency}
          onChange={(event) => {
            const code = event.target.value as CurrencyCode
            setCurrency(code)
            setSpreadPercent(String(defaultSpreadPercent(code, 'tt')))
          }}
        >
          {CURRENCIES.map((item) => (
            <option key={item.code} value={item.code}>
              {item.code} · {item.name}
            </option>
          ))}
        </select>
      </label>

      <p className="text-xs text-muted">
        전신환매도(고객이 외화 구매) · 전신료 {formatKrw(WIRE_FEE_KRW)}/건 ·
        송금수수료는 USD 구간표 적용
      </p>

      <Input
        label="송금 외화 금액"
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

      <div className="grid gap-3 sm:grid-cols-2">
        <Input
          label="전신환 스프레드율 (%)"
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
      </div>

      <div className="result-box space-y-1 text-sm">
        {result && parsed.ok ? (
          <>
            {parsed.preferenceClamped ? (
              <p className="text-xs text-amber-700 dark:text-amber-300">
                우대율은 0~100%로 제한하여 계산했습니다.
              </p>
            ) : null}
            <p>
              전신환매도 적용환율:{' '}
              <strong>{formatRate(result.appliedRate)}</strong>
            </p>
            <p>
              원화환산 송금원금:{' '}
              <strong>{formatKrw(result.principalKrw)}</strong>
            </p>
            <p>
              송금수수료:{' '}
              <strong>{formatKrw(result.remittanceFeeKrw)}</strong>
            </p>
            <p>
              전신료: <strong>{formatKrw(result.wireFeeKrw)}</strong>
            </p>
            <p>
              총 출금액: <strong>{formatKrw(result.totalDebitKrw)}</strong>
            </p>
            <p className="text-xs text-muted">
              송금 {formatNumber(parsed.foreignAmount, 2)} {currency}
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
