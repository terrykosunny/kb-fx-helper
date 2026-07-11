/** 숫자·소수점만 남긴다. 문자·특수문자는 제거. */
export function sanitizeDecimalInput(raw: string): string {
  const cleaned = raw.replace(/[^\d.]/g, '')
  const [head, ...rest] = cleaned.split('.')
  if (rest.length === 0) return head ?? ''
  return `${head}.${rest.join('')}`
}

function isBlank(value: string): boolean {
  return value.trim() === ''
}

export type ExchangeInputFields = {
  baseRate: string
  foreignAmount: string
  spreadPercent: string
  preferencePercent: string
}

export type ExchangeParseOk = {
  ok: true
  baseRate: number
  foreignAmount: number
  spreadRate: number
  /** 0~1로 클램프된 우대율 */
  preferenceRate: number
  /** 우대율이 입력 범위 밖이라 보정됨 */
  preferenceClamped: boolean
}

export type ExchangeParseErr = {
  ok: false
  message: string
}

export type ExchangeParseResult = ExchangeParseOk | ExchangeParseErr

/**
 * 환전 입력 검증.
 * - 매매기준율/금액: 빈 값·0·음수·비가능 숫자 → 계산 불가 + 안내
 * - 우대율: 0~100 밖이면 클램프 (preferenceClamped=true)
 */
export function parseExchangeInputs(
  fields: ExchangeInputFields,
): ExchangeParseResult {
  if (isBlank(fields.baseRate) || isBlank(fields.foreignAmount)) {
    return {
      ok: false,
      message: '매매기준율과 외화 금액을 입력해 주세요.',
    }
  }

  const baseRate = Number(fields.baseRate)
  const foreignAmount = Number(fields.foreignAmount)
  const spreadPercent = isBlank(fields.spreadPercent)
    ? 0
    : Number(fields.spreadPercent)
  const rawPreference = isBlank(fields.preferencePercent)
    ? 0
    : Number(fields.preferencePercent)

  if (!Number.isFinite(baseRate) || !Number.isFinite(foreignAmount)) {
    return {
      ok: false,
      message: '매매기준율과 외화 금액은 숫자만 입력할 수 있습니다.',
    }
  }
  if (baseRate <= 0) {
    return {
      ok: false,
      message: '매매기준율은 0보다 큰 값이어야 합니다.',
    }
  }
  if (foreignAmount <= 0) {
    return {
      ok: false,
      message: '외화 금액은 0보다 큰 값이어야 합니다.',
    }
  }
  if (!Number.isFinite(spreadPercent) || spreadPercent < 0) {
    return {
      ok: false,
      message: '스프레드율은 0 이상의 숫자여야 합니다.',
    }
  }
  if (!Number.isFinite(rawPreference)) {
    return {
      ok: false,
      message: '우대율은 숫자만 입력할 수 있습니다.',
    }
  }

  const clampedPreference = Math.min(Math.max(rawPreference, 0), 100)
  const preferenceClamped = clampedPreference !== rawPreference

  return {
    ok: true,
    baseRate,
    foreignAmount,
    spreadRate: spreadPercent / 100,
    preferenceRate: clampedPreference / 100,
    preferenceClamped,
  }
}

export type RemittanceInputFields = {
  baseRate: string
  foreignAmount: string
  spreadPercent: string
  preferencePercent: string
}

export type RemittanceParseOk = {
  ok: true
  baseRate: number
  foreignAmount: number
  spreadRate: number
  preferenceRate: number
  preferenceClamped: boolean
}

export type RemittanceParseResult = RemittanceParseOk | ExchangeParseErr

export function parseRemittanceInputs(
  fields: RemittanceInputFields,
): RemittanceParseResult {
  if (isBlank(fields.baseRate) || isBlank(fields.foreignAmount)) {
    return {
      ok: false,
      message: '매매기준율과 송금 외화 금액을 입력해 주세요.',
    }
  }

  const baseRate = Number(fields.baseRate)
  const foreignAmount = Number(fields.foreignAmount)
  const spreadPercent = isBlank(fields.spreadPercent)
    ? 0
    : Number(fields.spreadPercent)
  const rawPreference = isBlank(fields.preferencePercent)
    ? 0
    : Number(fields.preferencePercent)

  if (!Number.isFinite(baseRate) || !Number.isFinite(foreignAmount)) {
    return {
      ok: false,
      message: '매매기준율과 송금 금액은 숫자만 입력할 수 있습니다.',
    }
  }
  if (baseRate <= 0) {
    return {
      ok: false,
      message: '매매기준율은 0보다 큰 값이어야 합니다.',
    }
  }
  if (foreignAmount <= 0) {
    return {
      ok: false,
      message: '송금 외화 금액은 0보다 큰 값이어야 합니다.',
    }
  }
  if (!Number.isFinite(spreadPercent) || spreadPercent < 0) {
    return {
      ok: false,
      message: '스프레드율은 0 이상의 숫자여야 합니다.',
    }
  }
  if (!Number.isFinite(rawPreference)) {
    return {
      ok: false,
      message: '우대율은 숫자만 입력할 수 있습니다.',
    }
  }

  const clampedPreference = Math.min(Math.max(rawPreference, 0), 100)

  return {
    ok: true,
    baseRate,
    foreignAmount,
    spreadRate: spreadPercent / 100,
    preferenceRate: clampedPreference / 100,
    preferenceClamped: clampedPreference !== rawPreference,
  }
}
