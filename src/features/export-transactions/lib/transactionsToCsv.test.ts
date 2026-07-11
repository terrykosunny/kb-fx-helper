import { describe, expect, it } from 'vitest'
import { createTransaction } from '@/entities/transaction'
import { transactionsToCsv } from './transactionsToCsv'

describe('transactionsToCsv', () => {
  it('헤더와 행을 CSV로 직렬화한다', () => {
    const csv = transactionsToCsv([
      createTransaction({
        id: 't1',
        createdAt: '2026-07-11T00:00:00.000Z',
        currency: 'USD',
        side: 'sell',
        foreignAmount: 100,
        appliedRate: 1377,
        krwAmount: 137700,
        memo: '여행, 환전',
      }),
    ])
    expect(csv.split('\n')[0]).toContain('currency')
    expect(csv).toContain('USD')
    expect(csv).toContain('"여행, 환전"')
  })
})
