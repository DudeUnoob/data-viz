import { useInView } from 'react-intersection-observer'

interface UseScrollTriggerOptions {
  threshold?: number
  triggerOnce?: boolean
  rootMargin?: string
}

export const useScrollTrigger = (options?: UseScrollTriggerOptions) => {
  const { ref, inView } = useInView({
    threshold: options?.threshold ?? 0.3,
    triggerOnce: options?.triggerOnce ?? false,
    rootMargin: options?.rootMargin ?? '0px',
  })

  return { ref, isVisible: inView }
}
