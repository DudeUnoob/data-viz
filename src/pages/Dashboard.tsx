import { useState, useMemo, useCallback } from 'react'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { CandlestickChart } from '@/components/charts/CandlestickChart'
import { LineChart } from '@/components/charts/LineChart'
import {
  generateStockData,
  generateStockList,
  getBasePriceForSymbol,
  generateRealtimePrice,
  STOCK_SYMBOLS,
} from '@/data/stockDataGenerator'
import { useRealtimeData } from '@/hooks/useRealtimeData'
import { formatCurrency, formatPercent } from '@/utils/formatters'
import { TimeRange, Stock } from '@/types'
import clsx from 'clsx'

const Dashboard = () => {
  const [selectedSymbol, setSelectedSymbol] = useState('AAPL')
  const [timeRange, setTimeRange] = useState<TimeRange>('1M')
  const [viewMode, setViewMode] = useState<'candlestick' | 'line'>('candlestick')

  const timeRanges: TimeRange[] = ['1D', '1W', '1M', '3M', '1Y', '5Y']

  const getDaysFromTimeRange = (range: TimeRange): number => {
    const map: Record<TimeRange, number> = {
      '1D': 1,
      '1W': 7,
      '1M': 30,
      '3M': 90,
      '1Y': 365,
      '5Y': 365 * 5,
      'ALL': 365 * 10,
    }
    return map[range] || 30
  }

  const baseData = useMemo(() => {
    const days = getDaysFromTimeRange(timeRange)
    const basePrice = getBasePriceForSymbol(selectedSymbol)
    return generateStockData(selectedSymbol, days, basePrice)
  }, [selectedSymbol, timeRange])

  const updateStockPrice = useCallback(
    (currentData: typeof baseData) => {
      if (currentData.length === 0) return currentData

      const lastCandle = currentData[currentData.length - 1]
      const newClose = generateRealtimePrice(lastCandle.close, 0.002)
      const newHigh = Math.max(lastCandle.high, newClose)
      const newLow = Math.min(lastCandle.low, newClose)

      return [
        ...currentData.slice(0, -1),
        {
          ...lastCandle,
          close: newClose,
          high: newHigh,
          low: newLow,
        },
      ]
    },
    []
  )

  const { data: stockData, isActive, toggle } = useRealtimeData({
    initialData: baseData,
    updateInterval: 2000,
    updateFn: updateStockPrice,
    enabled: true,
  })

  const { data: stockList } = useRealtimeData<Stock[]>({
    initialData: generateStockList(),
    updateInterval: 3000,
    updateFn: (stocks) =>
      stocks.map((stock) => ({
        ...stock,
        price: generateRealtimePrice(stock.price, 0.001),
        change: (generateRealtimePrice(stock.price, 0.001) - stock.price),
        changePercent: ((generateRealtimePrice(stock.price, 0.001) - stock.price) / stock.price) * 100,
      })),
    enabled: true,
  })

  const currentPrice = stockData[stockData.length - 1]?.close || 0
  const previousPrice = stockData[stockData.length - 2]?.close || currentPrice
  const priceChange = currentPrice - previousPrice
  const priceChangePercent = (priceChange / previousPrice) * 100

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Market Dashboard</h1>
        <p className="text-slate-400">Real-time stock market data visualization</p>
      </div>

      {/* Stock Ticker */}
      <Card className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <h2 className="text-2xl font-bold">{selectedSymbol}</h2>
              <span className="text-slate-400">{STOCK_SYMBOLS[selectedSymbol as keyof typeof STOCK_SYMBOLS]}</span>
            </div>
            <div className="flex items-baseline space-x-3">
              <span className="text-3xl font-bold">{formatCurrency(currentPrice)}</span>
              <span
                className={clsx(
                  'text-lg font-medium',
                  priceChange >= 0 ? 'text-success' : 'text-danger'
                )}
              >
                {formatPercent(priceChangePercent)}
              </span>
            </div>
          </div>
          <Button onClick={toggle} variant={isActive ? 'secondary' : 'primary'}>
            {isActive ? '⏸ Pause' : '▶ Resume'}
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Main Chart */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Price Chart</h3>
            <div className="flex space-x-2">
              <Button
                size="sm"
                variant={viewMode === 'candlestick' ? 'primary' : 'ghost'}
                onClick={() => setViewMode('candlestick')}
              >
                Candlestick
              </Button>
              <Button
                size="sm"
                variant={viewMode === 'line' ? 'primary' : 'ghost'}
                onClick={() => setViewMode('line')}
              >
                Line
              </Button>
            </div>
          </div>

          {/* Time Range Selector */}
          <div className="flex space-x-2 mb-4">
            {timeRanges.map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={clsx(
                  'px-3 py-1 rounded text-sm font-medium transition-all',
                  timeRange === range
                    ? 'bg-primary-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                )}
              >
                {range}
              </button>
            ))}
          </div>

          {viewMode === 'candlestick' ? (
            <CandlestickChart data={stockData} height={400} />
          ) : (
            <LineChart
              data={stockData.map((d) => ({ date: d.date, value: d.close }))}
              height={400}
              showArea
            />
          )}
        </Card>

        {/* Stock List */}
        <Card>
          <h3 className="text-lg font-semibold mb-4">Market Movers</h3>
          <div className="space-y-3 max-h-[500px] overflow-y-auto scrollbar-thin">
            {stockList
              .sort((a, b) => Math.abs(b.changePercent) - Math.abs(a.changePercent))
              .map((stock) => (
                <button
                  key={stock.symbol}
                  onClick={() => setSelectedSymbol(stock.symbol)}
                  className={clsx(
                    'w-full p-3 rounded-lg text-left transition-all',
                    selectedSymbol === stock.symbol
                      ? 'bg-primary-600/20 border border-primary-600'
                      : 'bg-slate-800/50 hover:bg-slate-800'
                  )}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold">{stock.symbol}</span>
                    <span className="text-sm">{formatCurrency(stock.price)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400 truncate">{stock.name}</span>
                    <span
                      className={clsx(
                        'text-xs font-medium',
                        stock.changePercent >= 0 ? 'text-success' : 'text-danger'
                      )}
                    >
                      {formatPercent(stock.changePercent)}
                    </span>
                  </div>
                </button>
              ))}
          </div>
        </Card>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Open', value: formatCurrency(stockData[stockData.length - 1]?.open || 0) },
          { label: 'High', value: formatCurrency(Math.max(...stockData.map((d) => d.high))) },
          { label: 'Low', value: formatCurrency(Math.min(...stockData.map((d) => d.low))) },
          {
            label: 'Volume',
            value: `${((stockData[stockData.length - 1]?.volume || 0) / 1_000_000).toFixed(2)}M`,
          },
        ].map((stat) => (
          <Card key={stat.label}>
            <div className="text-sm text-slate-400 mb-1">{stat.label}</div>
            <div className="text-2xl font-bold">{stat.value}</div>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default Dashboard
