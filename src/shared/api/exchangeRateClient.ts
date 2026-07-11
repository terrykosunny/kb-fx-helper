import type { CurrencyCode } from '@/shared/config'
import { roundHalfUp } from '@/shared/lib'

export type ExchangeRateQuote = {
  currency: CurrencyCode
  /** 원화 기준 매매기준율 (JPY는 100엔당으로 환산) */
  baseRate: number
  /** API 원본 (1외화당 KRW) — Eximbank는 고시 단위 반영 전 값일 수 있음 */
  krwPerUnit: number
  fetchedAt: string
  source: string
}

type OpenErApiResponse = {
  result: string
  base_code: string
  time_last_update_utc?: string
  rates: Record<string, number>
}

/** 한국수출입은행 환율 API 응답 항목 */
type EximRateRow = {
  cur_unit: string
  deal_bas_r: string
  ttb?: string
  tts?: string
}

const OPEN_ER_API = 'https://open.er-api.com/v6/latest'
const EXIM_API =
  'https://oapi.koreaexim.go.kr/site/program/financial/exchangeJSON'

const EXIM_CUR_UNIT: Record<CurrencyCode, string> = {
  USD: 'USD',
  EUR: 'EUR',
  JPY: 'JPY(100)',
  CNY: 'CNH',
  GBP: 'GBP',
}

/**
 * 실시간 환율 조회.
 * 1) `VITE_EXIM_AUTH_KEY`가 있으면 한국수출입은행 API 우선
 * 2) 실패·미설정 시 open.er-api.com (API 키 불필요)
 */
export async function fetchExchangeRate(
  currency: CurrencyCode,
): Promise<ExchangeRateQuote> {
  const authKey = import.meta.env.VITE_EXIM_AUTH_KEY as string | undefined
  if (authKey) {
    try {
      return await fetchFromEximbank(currency, authKey)
    } catch {
      // 폴백
    }
  }
  return fetchFromOpenErApi(currency)
}

async function fetchFromEximbank(
  currency: CurrencyCode,
  authKey: string,
): Promise<ExchangeRateQuote> {
  const today = formatYyyymmdd(new Date())
  const url = `${EXIM_API}?authkey=${encodeURIComponent(authKey)}&searchdate=${today}&data=AP01`
  const response = await fetch(url)
  if (!response.ok) {
    throw new Error(`수출입은행 API 오류 (${response.status})`)
  }
  const rows = (await response.json()) as EximRateRow[]
  if (!Array.isArray(rows) || rows.length === 0) {
    throw new Error('수출입은행 환율 데이터가 없습니다. (영업일·인증키 확인)')
  }

  const unit = EXIM_CUR_UNIT[currency]
  const row = rows.find((item) => item.cur_unit === unit)
  if (!row?.deal_bas_r) {
    throw new Error(`${currency} 매매기준율을 찾지 못했습니다.`)
  }

  // "1,320.5" 형태 → 이미 JPY(100)는 100엔당 고시
  const baseRate = roundHalfUp(parseKoreanNumber(row.deal_bas_r), 2)
  const quoteUnit = currency === 'JPY' ? 100 : 1

  return {
    currency,
    baseRate,
    krwPerUnit: roundHalfUp(baseRate / quoteUnit, 4),
    fetchedAt: new Date().toISOString(),
    source: 'koreaexim.go.kr',
  }
}

async function fetchFromOpenErApi(
  currency: CurrencyCode,
): Promise<ExchangeRateQuote> {
  const response = await fetch(`${OPEN_ER_API}/${currency}`)
  if (!response.ok) {
    throw new Error(`환율 API 오류 (${response.status})`)
  }
  const data = (await response.json()) as OpenErApiResponse
  if (data.result !== 'success' || typeof data.rates?.KRW !== 'number') {
    throw new Error('환율 응답을 해석할 수 없습니다.')
  }

  const krwPerUnit = data.rates.KRW
  const quoteUnit = currency === 'JPY' ? 100 : 1
  const baseRate = roundHalfUp(krwPerUnit * quoteUnit, 2)

  return {
    currency,
    baseRate,
    krwPerUnit,
    fetchedAt: data.time_last_update_utc
      ? new Date(data.time_last_update_utc).toISOString()
      : new Date().toISOString(),
    source: 'open.er-api.com',
  }
}

function parseKoreanNumber(value: string): number {
  return Number(value.replace(/,/g, ''))
}

function formatYyyymmdd(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}${m}${d}`
}
