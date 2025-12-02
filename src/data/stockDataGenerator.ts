import { StockData, Stock } from '@/types'

export const STOCK_SYMBOLS = {
  AAPL: 'Apple Inc.',
  GOOGL: 'Alphabet Inc.',
  MSFT: 'Microsoft Corporation',
  AMZN: 'Amazon.com Inc.',
  TSLA: 'Tesla Inc.',
  NVDA: 'NVIDIA Corporation',
  META: 'Meta Platforms Inc.',
  JPM: 'JPMorgan Chase & Co.',
}

export const generateStockData = (
  symbol: string,
  days: number = 365,
  basePrice: number = 100
): StockData[] => {
  const data: StockData[] = []
  const today = new Date()
  let price = basePrice

  for (let i = days; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)

    // Skip weekends
    if (date.getDay() === 0 || date.getDay() === 6) continue

    // Random walk with trend
    const change = (Math.random() - 0.48) * price * 0.03
    price = Math.max(price + change, basePrice * 0.5)

    const open = price
    const volatility = price * 0.02
    const high = open + Math.random() * volatility
    const low = open - Math.random() * volatility
    const close = low + Math.random() * (high - low)

    const volume = Math.floor(
      1_000_000 + Math.random() * 10_000_000
    )

    data.push({
      date,
      open,
      high,
      low,
      close,
      volume,
      symbol,
    })

    price = close
  }

  return data
}

export const generateRealtimePrice = (
  lastPrice: number,
  volatility: number = 0.001
): number => {
  const change = (Math.random() - 0.5) * lastPrice * volatility
  return Math.max(lastPrice + change, 1)
}

export const generateStockList = (): Stock[] => {
  return Object.entries(STOCK_SYMBOLS).map(([symbol, name]) => {
    const basePrice = 100 + Math.random() * 200
    const change = (Math.random() - 0.5) * 10
    const changePercent = (change / basePrice) * 100

    return {
      symbol,
      name,
      price: basePrice,
      change,
      changePercent,
    }
  })
}

export const getBasePriceForSymbol = (symbol: string): number => {
  const prices: Record<string, number> = {
    AAPL: 180,
    GOOGL: 140,
    MSFT: 370,
    AMZN: 170,
    TSLA: 240,
    NVDA: 480,
    META: 320,
    JPM: 150,
  }
  return prices[symbol] || 100
}
