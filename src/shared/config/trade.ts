/**
 * 거래 방향 — 고객 기준
 * - buy: 현찰/외화 살 때 → 적용환율에 +스프레드
 * - sell: 현찰/외화 팔 때 → 적용환율에 −스프레드
 */
export type TradeSide = 'buy' | 'sell'

/** 현찰 | 전신환(송금) */
export type RateChannel = 'cash' | 'tt'

export function sideLabel(side: TradeSide): string {
  return side === 'buy' ? '살 때' : '팔 때'
}

export function channelLabel(channel: RateChannel): string {
  return channel === 'cash' ? '현찰' : '전신환'
}
