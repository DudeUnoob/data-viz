import { useMemo } from 'react'
import { Card } from '@/components/ui/Card'
import { LineChart } from '@/components/charts/LineChart'
import { PieChart } from '@/components/charts/PieChart'
import { BarChart } from '@/components/charts/BarChart'
import {
  generatePortfolio,
  generatePortfolioPerformance,
  calculatePortfolioMetrics,
} from '@/data/portfolioDataGenerator'
import { formatCurrency, formatPercent } from '@/utils/formatters'
import clsx from 'clsx'

const Explorer = () => {
  const portfolio = useMemo(() => generatePortfolio(), [])
  const performance = useMemo(() => generatePortfolioPerformance(365, 100000), [])
  const metrics = useMemo(() => calculatePortfolioMetrics(portfolio), [portfolio])

  const sectorAllocation = useMemo(() => {
    const sectors = portfolio.reduce((acc, asset) => {
      const value = asset.shares * asset.currentPrice
      acc[asset.sector] = (acc[asset.sector] || 0) + value
      return acc
    }, {} as Record<string, number>)

    return Object.entries(sectors).map(([label, value]) => ({
      label,
      value,
    }))
  }, [portfolio])

  const assetPerformance = useMemo(() => {
    return portfolio.map((asset) => {
      const gainPercent = ((asset.currentPrice - asset.avgCost) / asset.avgCost) * 100
      return {
        label: asset.symbol,
        value: gainPercent,
        color: gainPercent >= 0 ? '#10b981' : '#ef4444',
      }
    }).sort((a, b) => b.value - a.value)
  }, [portfolio])

  const performanceData = useMemo(() => {
    return performance.map((p) => ({
      date: p.date,
      value: p.value,
    }))
  }, [performance])

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Portfolio Explorer</h1>
        <p className="text-slate-400">Analyze your investment portfolio with interactive visualizations</p>
      </div>

      {/* Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <Card>
          <div className="text-sm text-slate-400 mb-1">Total Value</div>
          <div className="text-2xl font-bold text-primary-400">
            {formatCurrency(metrics.totalValue)}
          </div>
        </Card>
        <Card>
          <div className="text-sm text-slate-400 mb-1">Total Gain/Loss</div>
          <div
            className={clsx(
              'text-2xl font-bold',
              metrics.totalGain >= 0 ? 'text-success' : 'text-danger'
            )}
          >
            {formatCurrency(metrics.totalGain)}
          </div>
        </Card>
        <Card>
          <div className="text-sm text-slate-400 mb-1">Return</div>
          <div
            className={clsx(
              'text-2xl font-bold',
              metrics.totalGainPercent >= 0 ? 'text-success' : 'text-danger'
            )}
          >
            {formatPercent(metrics.totalGainPercent)}
          </div>
        </Card>
        <Card>
          <div className="text-sm text-slate-400 mb-1">Total Cost</div>
          <div className="text-2xl font-bold">{formatCurrency(metrics.totalCost)}</div>
        </Card>
      </div>

      {/* Performance Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-semibold mb-4">Portfolio Performance (1 Year)</h3>
          <div className="mb-4">
            <LineChart data={performanceData} height={350} color="#0ea5e9" showArea />
          </div>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <div className="text-slate-400">Starting Value</div>
              <div className="font-semibold">{formatCurrency(performance[0]?.value || 0)}</div>
            </div>
            <div>
              <div className="text-slate-400">Current Value</div>
              <div className="font-semibold text-primary-400">
                {formatCurrency(performance[performance.length - 1]?.value || 0)}
              </div>
            </div>
            <div>
              <div className="text-slate-400">1Y Return</div>
              <div
                className={clsx(
                  'font-semibold',
                  metrics.totalGainPercent >= 0 ? 'text-success' : 'text-danger'
                )}
              >
                {formatPercent(
                  ((performance[performance.length - 1]?.value - performance[0]?.value) /
                    performance[0]?.value) *
                    100
                )}
              </div>
            </div>
          </div>
        </Card>

        {/* Top/Bottom Performers */}
        <Card>
          <h3 className="text-lg font-semibold mb-4">Top & Bottom</h3>
          <div className="space-y-4">
            <div className="p-4 bg-success/10 rounded-lg border border-success/30">
              <div className="text-xs text-slate-400 mb-2">Best Performer</div>
              {metrics.bestPerformer && (
                <>
                  <div className="font-bold text-lg">{metrics.bestPerformer.symbol}</div>
                  <div className="text-sm text-slate-300">{metrics.bestPerformer.name}</div>
                  <div className="text-success font-semibold mt-2">
                    {formatPercent(
                      ((metrics.bestPerformer.currentPrice - metrics.bestPerformer.avgCost) /
                        metrics.bestPerformer.avgCost) *
                        100
                    )}
                  </div>
                </>
              )}
            </div>
            <div className="p-4 bg-danger/10 rounded-lg border border-danger/30">
              <div className="text-xs text-slate-400 mb-2">Worst Performer</div>
              {metrics.worstPerformer && (
                <>
                  <div className="font-bold text-lg">{metrics.worstPerformer.symbol}</div>
                  <div className="text-sm text-slate-300">{metrics.worstPerformer.name}</div>
                  <div className="text-danger font-semibold mt-2">
                    {formatPercent(
                      ((metrics.worstPerformer.currentPrice - metrics.worstPerformer.avgCost) /
                        metrics.worstPerformer.avgCost) *
                        100
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </Card>
      </div>

      {/* Allocation and Performance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card>
          <h3 className="text-lg font-semibold mb-4">Sector Allocation</h3>
          <PieChart data={sectorAllocation} height={400} valueFormat={formatCurrency} />
        </Card>

        <Card>
          <h3 className="text-lg font-semibold mb-4">Asset Performance</h3>
          <BarChart
            data={assetPerformance}
            height={400}
            valueFormat={(v) => `${v.toFixed(1)}%`}
            horizontal
          />
        </Card>
      </div>

      {/* Holdings Table */}
      <Card>
        <h3 className="text-lg font-semibold mb-4">Holdings</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-400">Symbol</th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-slate-400">Name</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-slate-400">Shares</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-slate-400">Avg Cost</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-slate-400">Current</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-slate-400">Gain/Loss</th>
                <th className="text-right py-3 px-4 text-sm font-semibold text-slate-400">Value</th>
              </tr>
            </thead>
            <tbody>
              {portfolio.map((asset) => {
                const gainLoss = (asset.currentPrice - asset.avgCost) * asset.shares
                const gainLossPercent =
                  ((asset.currentPrice - asset.avgCost) / asset.avgCost) * 100
                const totalValue = asset.shares * asset.currentPrice

                return (
                  <tr key={asset.symbol} className="border-b border-slate-800/50 hover:bg-slate-800/30">
                    <td className="py-3 px-4 font-semibold">{asset.symbol}</td>
                    <td className="py-3 px-4 text-sm text-slate-300">{asset.name}</td>
                    <td className="py-3 px-4 text-right">{asset.shares}</td>
                    <td className="py-3 px-4 text-right text-sm">{formatCurrency(asset.avgCost)}</td>
                    <td className="py-3 px-4 text-right text-sm">
                      {formatCurrency(asset.currentPrice)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div
                        className={clsx(
                          'font-semibold',
                          gainLoss >= 0 ? 'text-success' : 'text-danger'
                        )}
                      >
                        {formatCurrency(gainLoss)}
                      </div>
                      <div
                        className={clsx(
                          'text-xs',
                          gainLoss >= 0 ? 'text-success' : 'text-danger'
                        )}
                      >
                        ({formatPercent(gainLossPercent)})
                      </div>
                    </td>
                    <td className="py-3 px-4 text-right font-semibold">
                      {formatCurrency(totalValue)}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

export default Explorer
