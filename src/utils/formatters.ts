import { format } from 'd3-format'
import { timeFormat } from 'd3-time-format'

export const formatCurrency = (value: number): string => {
  const formatter = format('$,.2f')
  return formatter(value)
}

export const formatLargeCurrency = (value: number): string => {
  if (value >= 1_000_000_000) {
    return `$${format('.2f')(value / 1_000_000_000)}B`
  } else if (value >= 1_000_000) {
    return `$${format('.2f')(value / 1_000_000)}M`
  } else if (value >= 1_000) {
    return `$${format('.2f')(value / 1_000)}K`
  }
  return formatCurrency(value)
}

export const formatPercent = (value: number): string => {
  return format('+.2%')(value / 100)
}

export const formatPercentSimple = (value: number): string => {
  return format('.1%')(value)
}

export const formatNumber = (value: number): string => {
  return format(',.0f')(value)
}

export const formatDate = (date: Date): string => {
  return timeFormat('%b %d, %Y')(date)
}

export const formatDateTime = (date: Date): string => {
  return timeFormat('%b %d, %Y %I:%M %p')(date)
}

export const formatShortDate = (date: Date): string => {
  return timeFormat('%m/%d')(date)
}

export const formatMonthYear = (date: Date): string => {
  return timeFormat('%b %Y')(date)
}

export const formatYear = (date: Date): string => {
  return timeFormat('%Y')(date)
}
