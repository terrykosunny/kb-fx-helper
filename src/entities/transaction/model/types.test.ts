import { describe, expect, it } from 'vitest'
import { createTransaction, filterTransactions } from './types'

describe('filterTransactions', () => {
  const samples = [
    createTransaction({
      currency: 'USD',
      side: 'sell',
      foreignAmount: 100,
      appliedRate: 1377,
      krwAmount: 137700,
      memo: '여행 환전',
    }),
    createTransaction({
      currency: 'JPY',
      side: 'buy',
      foreignAmount: 10000,
      appliedRate: 900,
      krwAmount: 90000,
      memo: '엔화 매도',
    }),
  ]

  it('통화 코드로 필터한다', () => {
    expect(filterTransactions(samples, 'jpy')).toHaveLength(1)
  })

  it('메모 키워드로 필터한다', () => {
    expect(filterTransactions(samples, '여행')).toHaveLength(1)
  })

  it('빈 검색어면 전체를 반환한다', () => {
    expect(filterTransactions(samples, '  ')).toHaveLength(2)
  })
})
