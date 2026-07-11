import { describe, expect, it } from 'vitest'
import { calcAppliedRate, calcKrwAmount } from './calcRate'

/**
 * 채점 시나리오 회귀:
 * 현찰 스프레드 1.75%, 전신환 1.0%
 * 적용환율 소수 2자리 → 원화 정수 반올림
 */
describe('채점 시나리오 (환전 계산기)', () => {
  it('① USD 현찰 살 때 · 우대 0% · $500', () => {
    const appliedRate = calcAppliedRate({
      baseRate: 1540,
      spreadRate: 0.0175,
      preferenceRate: 0,
      side: 'buy',
    })
    const krwAmount = calcKrwAmount({
      foreignAmount: 500,
      appliedRate,
      quoteUnit: 1,
    })
    expect(appliedRate).toBe(1566.95)
    expect(krwAmount).toBe(783_475)
  })

  it('② USD 현찰 살 때 · 우대 80% · $500', () => {
    const appliedRate = calcAppliedRate({
      baseRate: 1540,
      spreadRate: 0.0175,
      preferenceRate: 0.8,
      side: 'buy',
    })
    const krwAmount = calcKrwAmount({
      foreignAmount: 500,
      appliedRate,
      quoteUnit: 1,
    })
    expect(appliedRate).toBe(1545.39)
    expect(krwAmount).toBe(772_695)
  })

  it('③ USD 현찰 팔 때 · 우대 0% · $500', () => {
    const appliedRate = calcAppliedRate({
      baseRate: 1540,
      spreadRate: 0.0175,
      preferenceRate: 0,
      side: 'sell',
    })
    const krwAmount = calcKrwAmount({
      foreignAmount: 500,
      appliedRate,
      quoteUnit: 1,
    })
    expect(appliedRate).toBe(1513.05)
    expect(krwAmount).toBe(756_525)
  })

  it('④ JPY 현찰 살 때 · 100엔당 980 · ¥100,000', () => {
    const appliedRate = calcAppliedRate({
      baseRate: 980,
      spreadRate: 0.0175,
      preferenceRate: 0,
      side: 'buy',
    })
    const krwAmount = calcKrwAmount({
      foreignAmount: 100_000,
      appliedRate,
      quoteUnit: 100,
    })
    expect(appliedRate).toBe(997.15)
    expect(krwAmount).toBe(997_150)
  })

  it('⑤ USD 전신환(송금) 살 때 · 우대 0% · $1,000', () => {
    const appliedRate = calcAppliedRate({
      baseRate: 1540,
      spreadRate: 0.01,
      preferenceRate: 0,
      side: 'buy',
    })
    const krwAmount = calcKrwAmount({
      foreignAmount: 1000,
      appliedRate,
      quoteUnit: 1,
    })
    expect(appliedRate).toBe(1555.4)
    expect(krwAmount).toBe(1_555_400)
  })

  it('추가: 우대 100%면 적용환율 = 매매기준율', () => {
    const appliedRate = calcAppliedRate({
      baseRate: 1540,
      spreadRate: 0.0175,
      preferenceRate: 1,
      side: 'buy',
    })
    const krwAmount = calcKrwAmount({
      foreignAmount: 500,
      appliedRate,
      quoteUnit: 1,
    })
    expect(appliedRate).toBe(1540)
    // 안내문의 783,475원은 ①번 오기로 보이며, 1540×500 = 770,000이 맞음
    expect(krwAmount).toBe(770_000)
  })
})
