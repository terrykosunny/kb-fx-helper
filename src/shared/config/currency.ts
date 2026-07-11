export type CurrencyCode = 'USD' | 'EUR' | 'JPY' | 'CNY' | 'GBP'

/**
 * 스프레드율 예시 (비율). 통화별로 다를 수 있어 UI에서 덮어쓴다.
 * - 현찰(cash): USD 1.75%
 * - 전신환(tt): USD 1.0% (현찰보다 작음)
 */
export const CASH_SPREAD_BY_CURRENCY: Record<CurrencyCode, number> = {
  USD: 0.0175,
  EUR: 0.0175,
  JPY: 0.0175,
  CNY: 0.0175,
  GBP: 0.0175,
}

export const TT_SPREAD_BY_CURRENCY: Record<CurrencyCode, number> = {
  USD: 0.01,
  EUR: 0.01,
  JPY: 0.01,
  CNY: 0.01,
  GBP: 0.01,
}

/** @deprecated CASH_SPREAD_BY_CURRENCY 사용 */
export const SPREAD_BY_CURRENCY = CASH_SPREAD_BY_CURRENCY

export const DEFAULT_PREFERENCE_RATE = 0

export function defaultSpreadPercent(
  currency: CurrencyCode,
  channel: 'cash' | 'tt' = 'cash',
): number {
  const table =
    channel === 'tt' ? TT_SPREAD_BY_CURRENCY : CASH_SPREAD_BY_CURRENCY
  return (table[currency] ?? 0.0175) * 100
}
