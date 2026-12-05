import { useEffect, useRef } from 'react'

export function useScrollReveal<T extends HTMLElement>() {
  const elementRef = useRef<T>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    element.dataset.scrollReveal = 'true'
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      element.dataset.scrollRevealed = 'true'
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        element.dataset.scrollRevealed = 'true'
        observer.disconnect()
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(element)

    return () => observer.disconnect()
  }, [])

  return elementRef
}
