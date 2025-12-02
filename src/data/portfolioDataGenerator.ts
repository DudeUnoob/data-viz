import { PortfolioAsset, PortfolioPerformance } from '@/types'
import { STOCK_SYMBOLS } from './stockDataGenerator'

export const SECTORS = [
  'Technology',
  'Healthcare',
  'Financial',
  'Consumer',
  'Energy',
  'Industrial',
]

export const generatePortfolio = (): PortfolioAsset[] => {
  const symbols = Object.entries(STOCK_SYMBOLS)
  const portfolio: PortfolioAsset[] = []

  const sectorMap: Record<string, string> = {
    AAPL: 'Technology',
    GOOGL: 'Technology',
    MSFT: 'Technology',
    AMZN: 'Consumer',
    TSLA: 'Consumer',
    NVDA: 'Technology',
    META: 'Technology',
    JPM: 'Financial',
  }

  symbols.forEach(([symbol, name]) => {
    const avgCost = 80 + Math.random() * 150
    const currentPrice = avgCost * (0.8 + Math.random() * 0.6)
    const shares = Math.floor(5 + Math.random() * 50)

    portfolio.push({
      symbol,
      name,
      shares,
      avgCost,
      currentPrice,
      sector: sectorMap[symbol] || 'Other',
    })
  })

  return portfolio
}

export const generatePortfolioPerformance = (
  days: number = 365,
  initialValue: number = 100000
): PortfolioPerformance[] => {
  const data: PortfolioPerformance[] = []
  const today = new Date()
  let portfolioValue = initialValue
  let benchmarkValue = initialValue

  for (let i = days; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)

    // Skip weekends
    if (date.getDay() === 0 || date.getDay() === 6) continue

    // Portfolio random walk (slightly better than market)
    const portfolioReturn = (Math.random() - 0.47) * 0.015
    portfolioValue = portfolioValue * (1 + portfolioReturn)

    // Benchmark (market) random walk
    const benchmarkReturn = (Math.random() - 0.48) * 0.015
    benchmarkValue = benchmarkValue * (1 + benchmarkReturn)

    data.push({
      date,
      value: Math.round(portfolioValue * 100) / 100,
      benchmark: Math.round(benchmarkValue * 100) / 100,
    })
  }

  return data
}

export const calculatePortfolioMetrics = (
  portfolio: PortfolioAsset[]
): {
  totalValue: number
  totalCost: number
  totalGain: number
  totalGainPercent: number
  bestPerformer: PortfolioAsset | null
  worstPerformer: PortfolioAsset | null
} => {
  let totalValue = 0
  let totalCost = 0
  let bestPerformer: PortfolioAsset | null = null
  let worstPerformer: PortfolioAsset | null = null
  let maxGainPercent = -Infinity
  let minGainPercent = Infinity

  portfolio.forEach((asset) => {
    const value = asset.shares * asset.currentPrice
    const cost = asset.shares * asset.avgCost
    const gainPercent = ((asset.currentPrice - asset.avgCost) / asset.avgCost) * 100

    totalValue += value
    totalCost += cost

    if (gainPercent > maxGainPercent) {
      maxGainPercent = gainPercent
      bestPerformer = asset
    }

    if (gainPercent < minGainPercent) {
      minGainPercent = gainPercent
      worstPerformer = asset
    }
  })

  const totalGain = totalValue - totalCost
  const totalGainPercent = (totalGain / totalCost) * 100

  return {
    totalValue,
    totalCost,
    totalGain,
    totalGainPercent,
    bestPerformer,
    worstPerformer,
  }
}
