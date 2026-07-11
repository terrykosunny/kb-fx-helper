import { calcAppliedRate, calcKrwAmount } from './calcRate'
import type { TradeSide } from '@/shared/config'

/**
 * 적용환율 계산 (명세서 단위 테스트 API)
 * @param baseRate 매매기준율
 * @param spreadPercent 스프레드율 % (예: 1.75)
 * @param preferencePercent 우대율 % (0~100)
 * @param side buy=살 때, sell=팔 때
 */
export function applyExchangeRate(
  baseRate: number,
  spreadPercent: number,
  preferencePercent: number,
  side: TradeSide,
): number {
  return calcAppliedRate({
    baseRate,
    spreadRate: spreadPercent / 100,
    preferenceRate: preferencePercent / 100,
    side,
  })
}

/**
 * 원화 환산 (명세서 단위 테스트 API)
 * @param foreignAmount 외화 금액
 * @param appliedRate 적용환율 (이미 소수 2자리)
 * @param currencyUnit 통화단위 (JPY=100)
 */
export function exchangeToKRW(
  foreignAmount: number,
  appliedRate: number,
  currencyUnit: number,
): number {
  return calcKrwAmount({
    foreignAmount,
    appliedRate,
    quoteUnit: currencyUnit,
  })
}
