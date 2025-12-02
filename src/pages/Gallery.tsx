import { useMemo } from 'react'
import { Card } from '@/components/ui/Card'
import { CandlestickChart } from '@/components/charts/CandlestickChart'
import { LineChart } from '@/components/charts/LineChart'
import { BarChart } from '@/components/charts/BarChart'
import { PieChart } from '@/components/charts/PieChart'
import { generateStockData, getBasePriceForSymbol } from '@/data/stockDataGenerator'
import { generateGDPStory } from '@/data/economicDataGenerator'
import { formatCurrency, formatLargeCurrency } from '@/utils/formatters'

const Gallery = () => {
  const candlestickData = useMemo(
    () => generateStockData('AAPL', 60, getBasePriceForSymbol('AAPL')),
    []
  )

  const lineData = useMemo(() => generateGDPStory().slice(-50), [])

  const barData = useMemo(
    () => [
      { label: 'AAPL', value: 2800, color: '#0ea5e9' },
      { label: 'MSFT', value: 2400, color: '#8b5cf6' },
      { label: 'GOOGL', value: 1900, color: '#10b981' },
      { label: 'AMZN', value: 1700, color: '#f59e0b' },
      { label: 'NVDA', value: 2200, color: '#ef4444' },
    ],
    []
  )

  const pieData = useMemo(
    () => [
      { label: 'Technology', value: 45 },
      { label: 'Healthcare', value: 20 },
      { label: 'Financial', value: 15 },
      { label: 'Consumer', value: 12 },
      { label: 'Energy', value: 8 },
    ],
    []
  )

  const areaData = useMemo(() => {
    const data = []
    const startDate = new Date()
    startDate.setMonth(startDate.getMonth() - 6)
    let value = 150

    for (let i = 0; i < 180; i++) {
      const date = new Date(startDate)
      date.setDate(date.getDate() + i)
      value = value * (1 + (Math.random() - 0.48) * 0.02)
      data.push({ date, value })
    }
    return data
  }, [])

  const charts = [
    {
      title: 'Candlestick Chart',
      description: 'Classic financial chart showing open, high, low, and close prices with interactive tooltips',
      component: <CandlestickChart data={candlestickData} height={350} />,
      techniques: ['SVG Rendering', 'Custom Shapes', 'Interactive Tooltips', 'Time Scales'],
    },
    {
      title: 'Area Chart',
      description: 'Line chart with gradient fill, perfect for showing trends over time',
      component: (
        <LineChart data={areaData} height={350} color="#8b5cf6" showArea yAxisFormat={formatCurrency} />
      ),
      techniques: ['Path Generation', 'Gradients', 'Curve Interpolation', 'Responsive Design'],
    },
    {
      title: 'Line Chart',
      description: 'Time series visualization with smooth curves and interactive data points',
      component: (
        <LineChart data={lineData} height={350} color="#10b981" yAxisFormat={formatLargeCurrency} />
      ),
      techniques: ['D3 Line Generator', 'Time Scales', 'Axes', 'Grid Lines'],
    },
    {
      title: 'Bar Chart',
      description: 'Comparing values across categories with animated bars and tooltips',
      component: <BarChart data={barData} height={350} valueFormat={(v) => `$${v}B`} />,
      techniques: ['Band Scales', 'Transitions', 'Color Mapping', 'Rounded Rectangles'],
    },
    {
      title: 'Horizontal Bar Chart',
      description: 'Alternative bar chart orientation for better label readability',
      component: <BarChart data={barData} height={350} valueFormat={(v) => `$${v}B`} horizontal />,
      techniques: ['Scale Inversion', 'Axis Positioning', 'Dynamic Layout', 'Hover Effects'],
    },
    {
      title: 'Donut Chart',
      description: 'Proportional data visualization with interactive segments',
      component: <PieChart data={pieData} height={350} valueFormat={(v) => `${v}%`} />,
      techniques: ['Arc Generation', 'Pie Layout', 'Polylines', 'Label Positioning'],
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Visualization Gallery</h1>
        <p className="text-slate-400">
          Explore diverse D3.js chart types and techniques for data visualization
        </p>
      </div>

      {/* Feature Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <Card>
          <div className="text-3xl mb-3">⚡</div>
          <h3 className="text-lg font-semibold mb-2">High Performance</h3>
          <p className="text-sm text-slate-400">
            Optimized rendering with efficient D3 update patterns and memoization
          </p>
        </Card>
        <Card>
          <div className="text-3xl mb-3">📱</div>
          <h3 className="text-lg font-semibold mb-2">Fully Responsive</h3>
          <p className="text-sm text-slate-400">
            Charts automatically adapt to container size using ResizeObserver
          </p>
        </Card>
        <Card>
          <div className="text-3xl mb-3">♿</div>
          <h3 className="text-lg font-semibold mb-2">Accessible</h3>
          <p className="text-sm text-slate-400">
            ARIA labels, semantic SVG, and keyboard navigation support
          </p>
        </Card>
      </div>

      {/* Chart Gallery */}
      <div className="space-y-12">
        {charts.map((chart, index) => (
          <div key={chart.title}>
            <Card>
              <div className="mb-6">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">{chart.title}</h2>
                    <p className="text-slate-400">{chart.description}</p>
                  </div>
                  <span className="px-3 py-1 bg-primary-600/20 text-primary-400 rounded-full text-sm font-medium">
                    {index + 1} of {charts.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2 mt-4">
                  {chart.techniques.map((technique) => (
                    <span
                      key={technique}
                      className="px-3 py-1 bg-slate-800 text-slate-300 rounded-full text-xs"
                    >
                      {technique}
                    </span>
                  ))}
                </div>
              </div>
              <div className="bg-slate-800/50 rounded-lg p-4">{chart.component}</div>
            </Card>
          </div>
        ))}
      </div>

      {/* Code Example */}
      <Card className="mt-12">
        <h3 className="text-xl font-semibold mb-4">Implementation Highlights</h3>
        <div className="space-y-4 text-sm">
          <div>
            <h4 className="font-semibold text-primary-400 mb-2">Custom React Hook for Responsive Charts</h4>
            <div className="bg-slate-800 rounded-lg p-4 font-mono text-xs overflow-x-auto">
              <pre className="text-slate-300">
{`// useChartDimensions.ts
const updateDimensions = () => {
  if (ref.current) {
    const { width, height } = ref.current.getBoundingClientRect()
    setDimensions(calculateDimensions(width, height, margin))
  }
}

const resizeObserver = new ResizeObserver(debounce(updateDimensions, 150))
resizeObserver.observe(ref.current)`}
              </pre>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-primary-400 mb-2">D3 Pattern with React</h4>
            <div className="bg-slate-800 rounded-lg p-4 font-mono text-xs overflow-x-auto">
              <pre className="text-slate-300">
{`// React manages the lifecycle, D3 handles the rendering
useEffect(() => {
  const svg = d3.select(svgRef.current)
  svg.selectAll('*').remove() // Clean slate on each render

  const line = d3.line()
    .x(d => xScale(d.date))
    .y(d => yScale(d.value))
    .curve(d3.curveMonotoneX)

  svg.append('path').datum(data).attr('d', line)
}, [data, dimensions])`}
              </pre>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-primary-400 mb-2">Key Features</h4>
            <ul className="list-disc list-inside space-y-2 text-slate-300">
              <li>TypeScript for type safety and better developer experience</li>
              <li>Custom hooks for reusable chart logic (dimensions, real-time data, scroll triggers)</li>
              <li>Memoized data generators for optimal performance</li>
              <li>Interactive tooltips with precise positioning</li>
              <li>Smooth transitions and animations using D3 transitions</li>
              <li>Responsive design with automatic chart resizing</li>
              <li>Accessibility features including ARIA labels and semantic HTML</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Tech Stack */}
      <Card className="mt-12">
        <h3 className="text-xl font-semibold mb-4">Technology Stack</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-semibold mb-3 text-primary-400">Frontend</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                React 18 with TypeScript
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                D3.js v7 for visualizations
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                TailwindCSS for styling
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-primary-500 rounded-full mr-3"></span>
                React Router for navigation
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-primary-400">Build & Testing</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-success rounded-full mr-3"></span>
                Vite for fast development
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-success rounded-full mr-3"></span>
                Vitest for unit testing
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-success rounded-full mr-3"></span>
                React Testing Library
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-success rounded-full mr-3"></span>
                ESLint for code quality
              </li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default Gallery
