import { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import { TimeSeriesData } from '@/types'
import { useChartDimensions } from '@/hooks/useChartDimensions'
import { formatCurrency, formatDate } from '@/utils/formatters'

interface LineChartProps {
  data: TimeSeriesData[]
  height?: number
  color?: string
  showArea?: boolean
  yAxisFormat?: (value: number) => string
}

export const LineChart = ({
  data,
  height = 300,
  color = '#0ea5e9',
  showArea = false,
  yAxisFormat = formatCurrency,
}: LineChartProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const [tooltip, setTooltip] = useState<{ x: number; y: number; data: TimeSeriesData } | null>(
    null
  )
  const dimensions = useChartDimensions(containerRef, { top: 20, right: 20, bottom: 40, left: 60 })

  useEffect(() => {
    if (!dimensions || !svgRef.current || data.length === 0) return

    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const { innerWidth, innerHeight, margin } = dimensions

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`)

    // Scales
    const xScale = d3
      .scaleTime()
      .domain(d3.extent(data, (d) => d.date) as [Date, Date])
      .range([0, innerWidth])

    const yScale = d3
      .scaleLinear()
      .domain([
        d3.min(data, (d) => d.value) as number * 0.95,
        d3.max(data, (d) => d.value) as number * 1.05,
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

    // Area (if enabled)
    if (showArea) {
      const area = d3
        .area<TimeSeriesData>()
        .x((d) => xScale(d.date))
        .y0(innerHeight)
        .y1((d) => yScale(d.value))
        .curve(d3.curveMonotoneX)

      g.append('path')
        .datum(data)
        .attr('fill', `url(#area-gradient)`)
        .attr('d', area)

      // Define gradient
      const defs = svg.append('defs')
      const gradient = defs
        .append('linearGradient')
        .attr('id', 'area-gradient')
        .attr('x1', '0%')
        .attr('y1', '0%')
        .attr('x2', '0%')
        .attr('y2', '100%')

      gradient.append('stop').attr('offset', '0%').attr('stop-color', color).attr('stop-opacity', 0.3)

      gradient.append('stop').attr('offset', '100%').attr('stop-color', color).attr('stop-opacity', 0)
    }

    // Line
    const line = d3
      .line<TimeSeriesData>()
      .x((d) => xScale(d.date))
      .y((d) => yScale(d.value))
      .curve(d3.curveMonotoneX)

    g.append('path')
      .datum(data)
      .attr('fill', 'none')
      .attr('stroke', color)
      .attr('stroke-width', 2)
      .attr('d', line)

    // Interactive circles
    g.selectAll('.data-point')
      .data(data.filter((_, i) => i % Math.ceil(data.length / 50) === 0))
      .join('circle')
      .attr('class', 'data-point')
      .attr('cx', (d) => xScale(d.date))
      .attr('cy', (d) => yScale(d.value))
      .attr('r', 4)
      .attr('fill', color)
      .attr('stroke', '#0f172a')
      .attr('stroke-width', 2)
      .style('cursor', 'pointer')
      .on('mouseenter', function (event, d) {
        d3.select(this).attr('r', 6)
        const circle = (event.currentTarget as SVGCircleElement).getBoundingClientRect()
        setTooltip({
          x: circle.left + circle.width / 2,
          y: circle.top,
          data: d,
        })
      })
      .on('mouseleave', function () {
        d3.select(this).attr('r', 4)
        setTooltip(null)
      })

    // Axes
    const xAxis = d3.axisBottom(xScale).ticks(6)
    const yAxis = d3.axisLeft(yScale).ticks(5).tickFormat((d) => yAxisFormat(d as number))

    g.append('g')
      .attr('class', 'axis')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(xAxis)

    g.append('g').attr('class', 'axis').call(yAxis)
  }, [dimensions, data, color, showArea, yAxisFormat])

  return (
    <div ref={containerRef} className="relative w-full" style={{ height }}>
      <svg ref={svgRef} width="100%" height="100%" role="img" aria-label="Line chart">
        <title>Time Series Line Chart</title>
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
          <div className="font-semibold">{formatDate(tooltip.data.date)}</div>
          <div className="text-sm mt-1">{yAxisFormat(tooltip.data.value)}</div>
        </div>
      )}
    </div>
  )
}
