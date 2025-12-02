export interface StockData {
  date: Date
  open: number
  high: number
  low: number
  close: number
  volume: number
  symbol: string
}

export interface TimeSeriesData {
  date: Date
  value: number
  label?: string
}

export interface PortfolioAsset {
  symbol: string
  name: string
  shares: number
  avgCost: number
  currentPrice: number
  sector: string
}

export interface PortfolioPerformance {
  date: Date
  value: number
  benchmark?: number
}

export interface EconomicIndicator {
  date: Date
  gdp?: number
  unemployment?: number
  inflation?: number
  interestRate?: number
}

export interface ChartMargin {
  top: number
  right: number
  bottom: number
  left: number
}

export interface ChartDimensions {
  width: number
  height: number
  margin: ChartMargin
  innerWidth: number
  innerHeight: number
}

export interface TooltipData {
  x: number
  y: number
  content: string | React.ReactNode
  visible: boolean
}

export type TimeRange = '1D' | '1W' | '1M' | '3M' | '1Y' | '5Y' | 'ALL'

export interface Stock {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
}
