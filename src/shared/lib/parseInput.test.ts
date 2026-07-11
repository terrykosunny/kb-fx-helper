import { describe, expect, it } from 'vitest'
import { parseExchangeInputs, sanitizeDecimalInput } from './parseInput'

describe('sanitizeDecimalInput', () => {
  it('문자·특수문자를 제거하고 숫자·소수점만 남긴다', () => {
    expect(sanitizeDecimalInput('12a3!@#4.5b')).toBe('1234.5')
    expect(sanitizeDecimalInput('-100')).toBe('100')
    expect(sanitizeDecimalInput('1.2.3')).toBe('1.23')
  })
})

describe('parseExchangeInputs — 예외·경계값', () => {
  const base = {
    baseRate: '1540',
    foreignAmount: '500',
    spreadPercent: '1.75',
    preferencePercent: '0',
  }

  it('빈 값이면 계산하지 않고 안내한다', () => {
    expect(parseExchangeInputs({ ...base, baseRate: '' }).ok).toBe(false)
    expect(parseExchangeInputs({ ...base, foreignAmount: '   ' }).ok).toBe(
      false,
    )
  })

  it('0·음수 매매기준율/금액은 계산하지 않는다', () => {
    expect(parseExchangeInputs({ ...base, baseRate: '0' }).ok).toBe(false)
    expect(parseExchangeInputs({ ...base, baseRate: '-10' }).ok).toBe(false)
    expect(parseExchangeInputs({ ...base, foreignAmount: '0' }).ok).toBe(false)
    expect(parseExchangeInputs({ ...base, foreignAmount: '-1' }).ok).toBe(
      false,
    )
  })

  it('우대율 0%면 preferenceRate=0 (스프레드 전액)', () => {
    const parsed = parseExchangeInputs({ ...base, preferencePercent: '0' })
    expect(parsed.ok && parsed.preferenceRate).toBe(0)
    expect(parsed.ok && parsed.preferenceClamped).toBe(false)
  })

  it('우대율 100%면 preferenceRate=1 (스프레드 0)', () => {
    const parsed = parseExchangeInputs({
      ...base,
      preferencePercent: '100',
    })
    expect(parsed.ok && parsed.preferenceRate).toBe(1)
  })

  it('우대율 음수/100 초과는 0~100으로 제한한다', () => {
    const low = parseExchangeInputs({ ...base, preferencePercent: '-10' })
    const high = parseExchangeInputs({ ...base, preferencePercent: '150' })
    expect(low.ok && low.preferenceRate).toBe(0)
    expect(low.ok && low.preferenceClamped).toBe(true)
    expect(high.ok && high.preferenceRate).toBe(1)
    expect(high.ok && high.preferenceClamped).toBe(true)
  })
})
