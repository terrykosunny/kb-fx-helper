import { roundHalfUp } from '@/shared/lib'
import type { TradeSide } from '@/shared/config'

export type { TradeSide }

export type AppliedRateInput = {
  /** 매매기준율 */
  baseRate: number
  /** 스프레드율 (예: 0.0175 = 1.75%). 현찰/전신환은 호출측에서 구분 */
  spreadRate: number
  /**
   * 우대율 0~1 (UI의 0~100%를 100으로 나눈 값).
   * 예: 50% → 0.5
   */
  preferenceRate: number
  /**
   * buy = 살 때(+), sell = 팔 때(−)
   * 전신환(송금)도 동일 식에 전신환 스프레드만 넣어 사용
   */
  side: TradeSide
}

/**
 * 적용환율(살 때) = 매매기준율 × (1 + 스프레드율 × (1 − 우대율))
 * 적용환율(팔 때) = 매매기준율 × (1 − 스프레드율 × (1 − 우대율))
 * → 소수점 2자리 반올림 후 반환
 */
export function calcAppliedRate({
  baseRate,
  spreadRate,
  preferenceRate,
  side,
}: AppliedRateInput): number {
  const preference = clamp(preferenceRate, 0, 1)
  const spread = Math.max(spreadRate, 0)
  const sign = side === 'buy' ? 1 : -1
  const applied = baseRate * (1 + sign * spread * (1 - preference))
  return roundHalfUp(applied, 2)
}

export type KrwAmountInput = {
  foreignAmount: number
  /** 이미 소수 2자리로 반올림된 적용환율 */
  appliedRate: number
  /** 통화단위 (JPY=100, 그 외 1) */
  quoteUnit: number
}

/**
 * 원화 금액 = 반올림( 외화금액 ÷ 통화단위 × 적용환율 )
 * 예: ¥100,000 → 100000÷100 × 100엔당환율
 */
export function calcKrwAmount({
  foreignAmount,
  appliedRate,
  quoteUnit,
}: KrwAmountInput): number {
  const unit = quoteUnit > 0 ? quoteUnit : 1
  return roundHalfUp((foreignAmount / unit) * appliedRate, 0)
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}
