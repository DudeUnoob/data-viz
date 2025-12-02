import { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import { StockData } from '@/types'
import { useChartDimensions } from '@/hooks/useChartDimensions'
import { formatCurrency, formatShortDate } from '@/utils/formatters'

interface CandlestickChartProps {
  data: StockData[]
  height?: number
}

export const CandlestickChart = ({ data, height = 400 }: CandlestickChartProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const [tooltip, setTooltip] = useState<{ x: number; y: number; data: StockData } | null>(null)
  const dimensions = useChartDimensions(containerRef, { top: 20, right: 60, bottom: 40, left: 60 })

  useEffect(() => {
    if (!dimensions || !svgRef.current || data.length === 0) return

    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const { innerWidth, innerHeight, margin } = dimensions

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`)

    // Scales
    const xScale = d3
      .scaleBand()
      .domain(data.map((d) => d.date.toISOString()))
      .range([0, innerWidth])
      .padding(0.2)

    const yScale = d3
      .scaleLinear()
      .domain([
        d3.min(data, (d) => d.low) as number * 0.99,
        d3.max(data, (d) => d.high) as number * 1.01,
      ])
      .range([innerHeight, 0])

    // Grid
    g.append('g')
      .attr('class', 'grid')
      .selectAll('line')
      .data(yScale.ticks(5))
      .join('line')
      .attr('x1', 0)
      .attr('x2', innerWidth)
      .attr('y1', (d) => yScale(d))
      .attr('y2', (d) => yScale(d))
      .attr('stroke', '#1e293b')
      .attr('stroke-opacity', 0.5)

    // Candlesticks
    const candlesticks = g
      .selectAll('.candlestick')
      .data(data)
      .join('g')
      .attr('class', 'candlestick')
      .attr('transform', (d) => `translate(${xScale(d.date.toISOString())},0)`)

    // Wicks (high-low lines)
    candlesticks
      .append('line')
      .attr('x1', xScale.bandwidth() / 2)
      .attr('x2', xScale.bandwidth() / 2)
      .attr('y1', (d) => yScale(d.high))
      .attr('y2', (d) => yScale(d.low))
      .attr('stroke', (d) => (d.close >= d.open ? '#10b981' : '#ef4444'))
      .attr('stroke-width', 1)

    // Bodies (open-close rectangles)
    candlesticks
      .append('rect')
      .attr('x', 0)
      .attr('y', (d) => yScale(Math.max(d.open, d.close)))
      .attr('width', xScale.bandwidth())
      .attr('height', (d) => Math.abs(yScale(d.open) - yScale(d.close)) || 1)
      .attr('fill', (d) => (d.close >= d.open ? '#10b981' : '#ef4444'))
      .attr('stroke', (d) => (d.close >= d.open ? '#059669' : '#dc2626'))
      .attr('stroke-width', 1)
      .style('cursor', 'pointer')
      .on('mouseenter', function (event, d) {
        d3.select(this).attr('opacity', 0.7)
        const rect = (event.currentTarget as SVGRectElement).getBoundingClientRect()
        setTooltip({
          x: rect.left + rect.width / 2,
          y: rect.top,
          data: d,
        })
      })
      .on('mouseleave', function () {
        d3.select(this).attr('opacity', 1)
        setTooltip(null)
      })

    // Axes
    const xAxis = d3
      .axisBottom(xScale)
      .tickValues(
        data
          .filter((_, i) => i % Math.ceil(data.length / 8) === 0)
          .map((d) => d.date.toISOString())
      )
      .tickFormat((d) => formatShortDate(new Date(d as string)))

    const yAxis = d3.axisRight(yScale).ticks(5).tickFormat((d) => formatCurrency(d as number))

    g.append('g')
      .attr('class', 'axis')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(xAxis)

    g.append('g').attr('class', 'axis').attr('transform', `translate(${innerWidth},0)`).call(yAxis)
  }, [dimensions, data])

  return (
    <div ref={containerRef} className="relative w-full" style={{ height }}>
      <svg ref={svgRef} width="100%" height="100%" role="img" aria-label="Candlestick chart">
        <title>Stock Price Candlestick Chart</title>
      </svg>
      {tooltip && (
        <div
          className="tooltip"
          style={{
            left: tooltip.x,
            top: tooltip.y - 10,
            transform: 'translate(-50%, -100%)',
          }}
        >
          <div className="font-semibold">{formatShortDate(tooltip.data.date)}</div>
          <div className="text-xs space-y-1 mt-1">
            <div>Open: {formatCurrency(tooltip.data.open)}</div>
            <div>High: {formatCurrency(tooltip.data.high)}</div>
            <div>Low: {formatCurrency(tooltip.data.low)}</div>
            <div>Close: {formatCurrency(tooltip.data.close)}</div>
          </div>
        </div>
      )}
    </div>
  )
}
