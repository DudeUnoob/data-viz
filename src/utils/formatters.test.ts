import { describe, it, expect } from 'vitest'
import { formatCurrency, formatLargeCurrency, formatPercent } from './formatters'

describe('formatters', () => {
  describe('formatCurrency', () => {
    it('formats currency correctly', () => {
      expect(formatCurrency(1234.56)).toBe('$1,234.56')
      expect(formatCurrency(0)).toBe('$0.00')
    })
  })

  describe('formatLargeCurrency', () => {
    it('formats billions correctly', () => {
      expect(formatLargeCurrency(1_500_000_000)).toBe('$1.50B')
    })

    it('formats millions correctly', () => {
      expect(formatLargeCurrency(2_500_000)).toBe('$2.50M')
    })

    it('formats thousands correctly', () => {
      expect(formatLargeCurrency(5_000)).toBe('$5.00K')
    })
  })

  describe('formatPercent', () => {
    it('formats positive percentages', () => {
      expect(formatPercent(5.5)).toBe('+5.50%')
    })

    it('formats negative percentages', () => {
      expect(formatPercent(-3.2)).toBe('−3.20%') // d3-format uses Unicode minus (U+2212)
    })
  })
})
