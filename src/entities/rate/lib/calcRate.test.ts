import { describe, expect, it } from 'vitest'
import { calcAppliedRate, calcKrwAmount } from './calcRate'

describe('calcAppliedRate', () => {
  it('살 때: 매매기준율 × (1 + 스프레드 × (1 − 우대))', () => {
    // 1350 × (1 + 0.0175 × 1) = 1373.625 → 1373.63
    expect(
      calcAppliedRate({
        baseRate: 1350,
        spreadRate: 0.0175,
        preferenceRate: 0,
        side: 'buy',
      }),
    ).toBe(1373.63)
  })

  it('팔 때: 매매기준율 × (1 − 스프레드 × (1 − 우대))', () => {
    // 1350 × (1 - 0.0175) = 1326.375 → 1326.38
    expect(
      calcAppliedRate({
        baseRate: 1350,
        spreadRate: 0.0175,
        preferenceRate: 0,
        side: 'sell',
      }),
    ).toBe(1326.38)
  })

  it('우대율 50%면 스프레드가 절반 반영된다 (살 때)', () => {
    // 1350 × (1 + 0.0175 × 0.5) = 1361.8125 → 1361.81
    expect(
      calcAppliedRate({
        baseRate: 1350,
        spreadRate: 0.0175,
        preferenceRate: 0.5,
        side: 'buy',
      }),
    ).toBe(1361.81)
  })

  it('전신환은 같은 식에 더 작은 스프레드를 쓴다', () => {
    // 1350 × (1 + 0.01) = 1363.5
    expect(
      calcAppliedRate({
        baseRate: 1350,
        spreadRate: 0.01,
        preferenceRate: 0,
        side: 'buy',
      }),
    ).toBe(1363.5)
  })

  it('적용환율은 소수점 2자리로 반올림한다', () => {
    // 1300.333 × (1 + 0.01) = 1313.33633 → 1313.34
    expect(
      calcAppliedRate({
        baseRate: 1300.333,
        spreadRate: 0.01,
        preferenceRate: 0,
        side: 'buy',
      }),
    ).toBe(1313.34)
  })
})

describe('calcKrwAmount', () => {
  it('원화 = 반올림(외화 ÷ 통화단위 × 적용환율)', () => {
    expect(
      calcKrwAmount({
        foreignAmount: 100,
        appliedRate: 1363.5,
        quoteUnit: 1,
      }),
    ).toBe(136350)
  })

  it('JPY: ¥100,000 → 1,000 × 100엔당 환율', () => {
    // 100000 ÷ 100 × 918 = 918_000
    expect(
      calcKrwAmount({
        foreignAmount: 100_000,
        appliedRate: 918,
        quoteUnit: 100,
      }),
    ).toBe(918_000)
  })
})
