/**
 * 건당 송금수수료 (USD 송금액 기준 예시)
 * ~500 / 500초과~2000 / 2000초과~5000 / 5000초과~20000 / 20000초과
 */
export const REMITTANCE_FEE_TIERS = [
  { maxExclusive: 500, feeKrw: 5_000 },
  { maxExclusive: 2_000, feeKrw: 10_000 },
  { maxExclusive: 5_000, feeKrw: 15_000 },
  { maxExclusive: 20_000, feeKrw: 20_000 },
] as const

export const REMITTANCE_FEE_OVER_MAX = 25_000

/** 전신료(해외) 건당 */
export const WIRE_FEE_KRW = 8_000
