import { useEffect, useRef, useState } from 'react'
import * as d3 from 'd3'
import { useChartDimensions } from '@/hooks/useChartDimensions'

interface PieChartData {
  label: string
  value: number
  color?: string
}

interface PieChartProps {
  data: PieChartData[]
  height?: number
  valueFormat?: (value: number) => string
}

const DEFAULT_COLORS = [
  '#0ea5e9',
  '#8b5cf6',
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#06b6d4',
  '#ec4899',
  '#6366f1',
]

export const PieChart = ({ data, height = 400, valueFormat = (v) => v.toString() }: PieChartProps) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const [tooltip, setTooltip] = useState<{ x: number; y: number; data: PieChartData } | null>(null)
  const dimensions = useChartDimensions(containerRef)

  useEffect(() => {
    if (!dimensions || !svgRef.current || data.length === 0) return

    const svg = d3.select(svgRef.current)
    svg.selectAll('*').remove()

    const { innerWidth, innerHeight, margin } = dimensions
    const radius = Math.min(innerWidth, innerHeight) / 2
    const innerRadius = radius * 0.6

    const g = svg
      .append('g')
      .attr('transform', `translate(${innerWidth / 2 + margin.left},${innerHeight / 2 + margin.top})`)

    const pie = d3
      .pie<PieChartData>()
      .value((d) => d.value)
      .sort(null)

    const arc = d3.arc<d3.PieArcDatum<PieChartData>>().innerRadius(innerRadius).outerRadius(radius)

    const outerArc = d3
      .arc<d3.PieArcDatum<PieChartData>>()
      .innerRadius(radius * 1.1)
      .outerRadius(radius * 1.1)

    const arcs = g
      .selectAll('.arc')
      .data(pie(data))
      .join('g')
      .attr('class', 'arc')

    // Slices
    arcs
      .append('path')
      .attr('d', arc)
      .attr('fill', (d, i) => d.data.color || DEFAULT_COLORS[i % DEFAULT_COLORS.length])
      .attr('stroke', '#0f172a')
      .attr('stroke-width', 2)
      .style('cursor', 'pointer')
      .on('mouseenter', function (event, d) {
        d3.select(this)
          .transition()
          .duration(200)
          .attr(
            'd',
            d3
              .arc<d3.PieArcDatum<PieChartData>>()
              .innerRadius(innerRadius)
              .outerRadius(radius * 1.05) as any
          )

        const path = (event.currentTarget as SVGPathElement).getBoundingClientRect()
        setTooltip({
          x: path.left + path.width / 2,
          y: path.top + path.height / 2,
          data: d.data,
        })
      })
      .on('mouseleave', function () {
        d3.select(this).transition().duration(200).attr('d', arc as any)
        setTooltip(null)
      })

    // Labels
    arcs
      .append('text')
      .attr('transform', (d) => {
        const pos = outerArc.centroid(d)
        const midAngle = d.startAngle + (d.endAngle - d.startAngle) / 2
        pos[0] = radius * 1.2 * (midAngle < Math.PI ? 1 : -1)
        return `translate(${pos})`
      })
      .attr('text-anchor', (d) => {
        const midAngle = d.startAngle + (d.endAngle - d.startAngle) / 2
        return midAngle < Math.PI ? 'start' : 'end'
      })
      .attr('fill', '#cbd5e1')
      .attr('font-size', '12px')
      .text((d) => d.data.label)

    // Polylines connecting labels
    arcs
      .append('polyline')
      .attr('points', (d) => {
        const pos = outerArc.centroid(d)
        const midAngle = d.startAngle + (d.endAngle - d.startAngle) / 2
        pos[0] = radius * 1.2 * (midAngle < Math.PI ? 1 : -1)
        const arcPos = arc.centroid(d)
        return [arcPos, outerArc.centroid(d), pos].map((p) => p.join(',')).join(' ')
      })
      .attr('fill', 'none')
      .attr('stroke', '#475569')
      .attr('stroke-width', 1)
  }, [dimensions, data, valueFormat])

  return (
    <div ref={containerRef} className="relative w-full" style={{ height }}>
      <svg ref={svgRef} width="100%" height="100%" role="img" aria-label="Pie chart">
        <title>Pie Chart</title>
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
