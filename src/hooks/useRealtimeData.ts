import { useState, useEffect, useCallback } from 'react'

interface UseRealtimeDataOptions<T> {
  initialData: T
  updateInterval: number
  updateFn: (currentData: T) => T
  enabled?: boolean
}

export const useRealtimeData = <T,>({
  initialData,
  updateInterval,
  updateFn,
  enabled = true,
}: UseRealtimeDataOptions<T>) => {
  const [data, setData] = useState<T>(initialData)
  const [isActive, setIsActive] = useState(enabled)

  const toggle = useCallback(() => {
    setIsActive((prev) => !prev)
  }, [])

  useEffect(() => {
    if (!isActive) return

    const interval = setInterval(() => {
      setData((currentData) => updateFn(currentData))
    }, updateInterval)

    return () => clearInterval(interval)
  }, [isActive, updateInterval, updateFn])

  return { data, isActive, toggle, setData }
}
