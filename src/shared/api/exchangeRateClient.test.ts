import { describe, expect, it, vi, afterEach } from 'vitest'
import { fetchExchangeRate } from './exchangeRateClient'

afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})

describe('fetchExchangeRate', () => {
  it('기본: open.er-api USD 응답을 매매기준율로 변환한다', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          result: 'success',
          base_code: 'USD',
          time_last_update_utc: 'Fri, 10 Jul 2026 00:00:00 +0000',
          rates: { KRW: 1350.12 },
        }),
      }),
    )

    const quote = await fetchExchangeRate('USD')
    expect(quote.baseRate).toBe(1350.12)
    expect(quote.source).toBe('open.er-api.com')
  })

  it('기본: JPY는 100엔당 고시환율로 환산한다', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          result: 'success',
          base_code: 'JPY',
          rates: { KRW: 9.1234 },
        }),
      }),
    )

    const quote = await fetchExchangeRate('JPY')
    expect(quote.baseRate).toBe(912.34)
  })

  it('VITE_EXIM_AUTH_KEY가 있으면 수출입은행 API를 우선한다', async () => {
    vi.stubEnv('VITE_EXIM_AUTH_KEY', 'test-key')
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [
          {
            cur_unit: 'USD',
            deal_bas_r: '1,320.5',
          },
        ],
      }),
    )

    const quote = await fetchExchangeRate('USD')
    expect(quote.baseRate).toBe(1320.5)
    expect(quote.source).toBe('koreaexim.go.kr')
  })
})
