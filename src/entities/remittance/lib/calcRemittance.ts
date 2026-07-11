import {
  REMITTANCE_FEE_OVER_MAX,
  REMITTANCE_FEE_TIERS,
  WIRE_FEE_KRW,
} from '@/shared/config'
import { roundHalfUp } from '@/shared/lib'

/**
 * USD 송금액 구간별 건당 송금수수료.
 * ~500 / 500초과~2,000 / … / 20,000초과
 */
export function lookupRemittanceFeeKrw(foreignAmount: number): number {
  const amount = Math.max(foreignAmount, 0)
  for (const tier of REMITTANCE_FEE_TIERS) {
    if (amount <= tier.maxExclusive) return tier.feeKrw
  }
  return REMITTANCE_FEE_OVER_MAX
}

export type OutboundRemittanceInput = {
  /** 송금 외화 금액 (예: $3,000) */
  foreignAmount: number
  /** 전신환 적용환율 (이미 소수 2자리) */
  appliedRate: number
  /** 통화단위 (JPY=100) */
  quoteUnit: number
  /** 전신료(해외). 기본 8,000원 */
  wireFeeKrw?: number
}

export type OutboundRemittanceResult = {
  /** 원화환산 송금원금 */
  principalKrw: number
  /** 건당 송금수수료 */
  remittanceFeeKrw: number
  /** 전신료 */
  wireFeeKrw: number
  /** 총 출금액 */
  totalDebitKrw: number
}

/**
 * 해외송금 출금 계산 (전신환매도 = 고객이 외화 구매).
 * 송금원금 = 반올림(외화 ÷ 단위 × 적용환율)
 * 총출금 = 송금원금 + 송금수수료 + 전신료
 */
export function calcOutboundRemittance({
  foreignAmount,
  appliedRate,
  quoteUnit,
  wireFeeKrw = WIRE_FEE_KRW,
}: OutboundRemittanceInput): OutboundRemittanceResult {
  const unit = quoteUnit > 0 ? quoteUnit : 1
  const principalKrw = roundHalfUp(
    (Math.max(foreignAmount, 0) / unit) * appliedRate,
    0,
  )
  const remittanceFeeKrw = lookupRemittanceFeeKrw(foreignAmount)
  const wire = Math.max(wireFeeKrw, 0)
  return {
    principalKrw,
    remittanceFeeKrw,
    wireFeeKrw: wire,
    totalDebitKrw: principalKrw + remittanceFeeKrw + wire,
  }
}

/** @deprecated calcOutboundRemittance 사용 */
export const calcRemittance = calcOutboundRemittance
