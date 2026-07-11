import { describe, expect, it } from 'vitest'
import { formatKrw, formatNumber, formatRate, roundHalfUp } from './format'

describe('roundHalfUp', () => {
  it('소수점 2자리로 반올림한다', () => {
    expect(roundHalfUp(1.235, 2)).toBe(1.24)
    expect(roundHalfUp(1.234, 2)).toBe(1.23)
  })

  it('정수 자리(원)로 반올림한다', () => {
    expect(roundHalfUp(1363.5, 0)).toBe(1364)
    expect(roundHalfUp(1363.4, 0)).toBe(1363)
  })
})

describe('formatNumber', () => {
  it('천 단위 콤마를 적용한다', () => {
    expect(formatNumber(1234567)).toBe('1,234,567')
  })
})

describe('formatKrw', () => {
  it("정수 원화를 천 단위 콤마와 '원'으로 표시한다", () => {
    expect(formatKrw(1234567)).toBe('1,234,567원')
    expect(formatKrw(0)).toBe('0원')
  })
})

describe('formatRate', () => {
  it('적용환율을 소수점 2자리로 표시한다', () => {
    expect(formatRate(1363.5)).toBe('1,363.50')
  })
})
