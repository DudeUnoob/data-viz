import { useState, useEffect, RefObject } from 'react'
import { ChartDimensions, ChartMargin } from '@/types'
import { calculateDimensions } from '@/utils/chartHelpers'
import { debounce } from '@/utils/chartHelpers'

export const useChartDimensions = (
  ref: RefObject<HTMLDivElement>,
  margin?: ChartMargin
): ChartDimensions | null => {
  const [dimensions, setDimensions] = useState<ChartDimensions | null>(null)

  useEffect(() => {
    const updateDimensions = () => {
      if (ref.current) {
        const { width, height } = ref.current.getBoundingClientRect()
        if (width > 0 && height > 0) {
          setDimensions(calculateDimensions(width, height, margin))
        }
      }
    }

    const debouncedUpdate = debounce(updateDimensions, 150)

    updateDimensions()

    const resizeObserver = new ResizeObserver(debouncedUpdate)
    if (ref.current) {
      resizeObserver.observe(ref.current)
    }

    return () => {
      resizeObserver.disconnect()
    }
  }, [ref, margin])

  return dimensions
}
