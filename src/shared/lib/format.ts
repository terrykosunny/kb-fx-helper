/** 지정 소수점 자리수로 반올림 (half-up) */
export function roundHalfUp(value: number, decimals: number): number {
  const factor = 10 ** decimals
  return Math.round((value + Number.EPSILON) * factor) / factor
}

/** 천 단위 구분 포맷 */
export function formatNumber(value: number, decimals = 0): string {
  return new Intl.NumberFormat('ko-KR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}

/** 원화 표시: 천 단위 콤마 + '원' */
export function formatKrw(value: number): string {
  return `${formatNumber(roundHalfUp(value, 0), 0)}원`
}

/** 적용환율 표시 (소수점 2자리) */
export function formatRate(value: number): string {
  return formatNumber(value, 2)
}

/** @deprecated formatKrw / formatRate 사용 */
export function formatCurrency(
  value: number,
  currency: string,
  decimals = 2,
): string {
  return `${formatNumber(value, decimals)} ${currency}`
}
