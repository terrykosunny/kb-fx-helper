import { describe, expect, it } from 'vitest'
import { getCurrency, isHundredUnitCurrency } from './types'

describe('getCurrency', () => {
  it('JPY는 100단위 고시 통화를 반환한다', () => {
    expect(getCurrency('JPY').quoteUnit).toBe(100)
    expect(isHundredUnitCurrency('JPY')).toBe(true)
  })

  it('USD는 1단위 고시 통화다', () => {
    expect(getCurrency('USD').quoteUnit).toBe(1)
    expect(isHundredUnitCurrency('USD')).toBe(false)
  })
})
