import type { CurrencyCode } from '@/shared/config'

export type { CurrencyCode }

export type Currency = {
  code: CurrencyCode
  name: string
  /** 표시 소수점 자리수 */
  decimals: number
  /**
   * 고시 단위. JPY=100이면 '100엔당 환율'.
   * 원화 환산 시 적용환율을 이 값으로 나눈다.
   */
  quoteUnit: number
}

export const CURRENCIES: Currency[] = [
  { code: 'USD', name: '미국 달러', decimals: 2, quoteUnit: 1 },
  { code: 'EUR', name: '유로', decimals: 2, quoteUnit: 1 },
  { code: 'JPY', name: '일본 엔', decimals: 0, quoteUnit: 100 },
  { code: 'CNY', name: '중국 위안', decimals: 2, quoteUnit: 1 },
  { code: 'GBP', name: '영국 파운드', decimals: 2, quoteUnit: 1 },
]

/** @deprecated CURRENCIES 사용 */
export const DEFAULT_CURRENCIES = CURRENCIES

export function getCurrency(code: CurrencyCode): Currency {
  const found = CURRENCIES.find((item) => item.code === code)
  if (!found) {
    throw new Error(`지원하지 않는 통화: ${code}`)
  }
  return found
}

export function isHundredUnitCurrency(code: CurrencyCode): boolean {
  return getCurrency(code).quoteUnit === 100
}
