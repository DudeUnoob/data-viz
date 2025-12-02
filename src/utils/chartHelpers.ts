import { ChartDimensions, ChartMargin } from '@/types'

export const calculateDimensions = (
  containerWidth: number,
  containerHeight: number,
  margin: ChartMargin = { top: 20, right: 30, bottom: 40, left: 60 }
): ChartDimensions => {
  return {
    width: containerWidth,
    height: containerHeight,
    margin,
    innerWidth: containerWidth - margin.left - margin.right,
    innerHeight: containerHeight - margin.top - margin.bottom,
  }
}

export const getColorScale = (theme: 'light' | 'dark' = 'dark') => {
  if (theme === 'dark') {
    return {
      background: '#0f172a',
      foreground: '#f8fafc',
      primary: '#0ea5e9',
      secondary: '#8b5cf6',
      success: '#10b981',
      danger: '#ef4444',
      warning: '#f59e0b',
      muted: '#64748b',
      border: '#334155',
    }
  }
  return {
    background: '#ffffff',
    foreground: '#0f172a',
    primary: '#0284c7',
    secondary: '#7c3aed',
    success: '#059669',
    danger: '#dc2626',
    warning: '#d97706',
    muted: '#94a3b8',
    border: '#e2e8f0',
  }
}

export const debounce = <T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: ReturnType<typeof setTimeout> | null = null
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

export const throttle = <T extends (...args: unknown[]) => unknown>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}
