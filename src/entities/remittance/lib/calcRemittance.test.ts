import { describe, expect, it } from 'vitest'
import {
  calcOutboundRemittance,
  lookupRemittanceFeeKrw,
} from './calcRemittance'

describe('lookupRemittanceFeeKrw', () => {
  it('USD 구간별 송금수수료를 반환한다', () => {
    expect(lookupRemittanceFeeKrw(500)).toBe(5_000)
    expect(lookupRemittanceFeeKrw(501)).toBe(10_000)
    expect(lookupRemittanceFeeKrw(2_000)).toBe(10_000)
    expect(lookupRemittanceFeeKrw(2_001)).toBe(15_000)
    expect(lookupRemittanceFeeKrw(5_000)).toBe(15_000)
    expect(lookupRemittanceFeeKrw(5_001)).toBe(20_000)
    expect(lookupRemittanceFeeKrw(20_000)).toBe(20_000)
    expect(lookupRemittanceFeeKrw(20_001)).toBe(25_000)
  })
})

describe('calcOutboundRemittance — 채점 시나리오', () => {
  it('$3,000 송금 / 전신환매도 적용환율 1,333.20', () => {
    // 적용환율은 entities/rate에서 산출 (1,320 × 1.01). 슬라이스 간 import 없이 결과만 검증
    const result = calcOutboundRemittance({
      foreignAmount: 3000,
      appliedRate: 1333.2,
      quoteUnit: 1,
    })

    expect(result).toEqual({
      principalKrw: 3_999_600,
      remittanceFeeKrw: 15_000,
      wireFeeKrw: 8_000,
      totalDebitKrw: 4_022_600,
    })
  })
})
