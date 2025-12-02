import { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import { useChartDimensions } from '@/hooks/useChartDimensions'

interface BarChartData {
  label: string
  value: number
  color?: string
}

interface BarChartProps {
  data: BarChartData[]
  height?: number
  valueFormat?: (value: number) => string
  horizontal?: boolean
}

export const BarChart = ({
  data,
  height = 400,
  valueFormat = (v) => v.toString(),
  horizontal = false,
}: BarChartProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const [tooltip, setTooltip] = useState<{ x: number; y: number; data: BarChartData } | null>(null)
  const dimensions = useChartDimensions(containerRef, {
    top: 20,
    right: 20,
    bottom: horizontal ? 40 : 80,
    left: horizontal ? 100 : 60,
  })

  useEffect(() => {
    if (!dimensions || !svgRef.current || data.length === 0) return

    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const { innerWidth, innerHeight, margin } = dimensions

    const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`)

    if (horizontal) {
      // Horizontal bar chart
      const xScale = d3
        .scaleLinear()
        .domain([0, d3.max(data, (d) => d.value) as number])
        .range([0, innerWidth])

      const yScale = d3
        .scaleBand()
        .domain(data.map((d) => d.label))
        .range([0, innerHeight])
        .padding(0.2)

      // Bars
      g.selectAll('.bar')
        .data(data)
        .join('rect')
        .attr('class', 'bar')
        .attr('x', 0)
        .attr('y', (d) => yScale(d.label)!)
        .attr('width', (d) => xScale(d.value))
        .attr('height', yScale.bandwidth())
        .attr('fill', (d) => d.color || '#0ea5e9')
        .attr('rx', 4)
        .style('cursor', 'pointer')
        .on('mouseenter', function (event, d) {
          d3.select(this).attr('opacity', 0.7)
          const rect = (event.currentTarget as SVGRectElement).getBoundingClientRect()
          setTooltip({
            x: rect.left + rect.width,
            y: rect.top + rect.height / 2,
            data: d,
          })
        })
        .on('mouseleave', function () {
          d3.select(this).attr('opacity', 1)
          setTooltip(null)
        })

      // Axes
      const xAxis = d3.axisBottom(xScale).ticks(5).tickFormat((d) => valueFormat(d as number))
      const yAxis = d3.axisLeft(yScale)

      g.append('g')
        .attr('class', 'axis')
        .attr('transform', `translate(0,${innerHeight})`)
        .call(xAxis)

      g.append('g').attr('class', 'axis').call(yAxis)
    } else {
      // Vertical bar chart
      const xScale = d3
        .scaleBand()
        .domain(data.map((d) => d.label))
        .range([0, innerWidth])
        .padding(0.2)

      const yScale = d3
        .scaleLinear()
        .domain([0, d3.max(data, (d) => d.value) as number])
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

      // Bars
      g.selectAll('.bar')
        .data(data)
        .join('rect')
        .attr('class', 'bar')
        .attr('x', (d) => xScale(d.label)!)
        .attr('y', (d) => yScale(d.value))
        .attr('width', xScale.bandwidth())
        .attr('height', (d) => innerHeight - yScale(d.value))
        .attr('fill', (d) => d.color || '#0ea5e9')
        .attr('rx', 4)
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
      const xAxis = d3.axisBottom(xScale)
      const yAxis = d3.axisLeft(yScale).ticks(5).tickFormat((d) => valueFormat(d as number))

      g.append('g')
        .attr('class', 'axis')
        .attr('transform', `translate(0,${innerHeight})`)
        .call(xAxis)
        .selectAll('text')
        .attr('transform', 'rotate(-45)')
        .style('text-anchor', 'end')

      g.append('g').attr('class', 'axis').call(yAxis)
    }
  }, [dimensions, data, valueFormat, horizontal])

  return (
    <div ref={containerRef} className="relative w-full" style={{ height }}>
      <svg ref={svgRef} width="100%" height="100%" role="img" aria-label="Bar chart">
        <title>Bar Chart</title>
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
          <div className="font-semibold">{tooltip.data.label}</div>
          <div className="text-sm mt-1">{valueFormat(tooltip.data.value)}</div>
        </div>
      )}
    </div>
  )
}
