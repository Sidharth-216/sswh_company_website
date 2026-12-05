import { useEffect, useRef } from 'react'

export function useScrollReveal<T extends HTMLElement>() {
  const elementRef = useRef<T>(null)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    element.dataset.scrollReveal = 'true'

    const revealIfInView = () => {
      const rect = element.getBoundingClientRect()
      if (rect.top <= window.innerHeight + 140) {
        element.dataset.scrollRevealed = 'true'
        return true
      }
      return false
    }

    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window) ||
      revealIfInView()
    ) {
      element.dataset.scrollRevealed = 'true'
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && !revealIfInView()) return
        element.dataset.scrollRevealed = 'true'
        observer.disconnect()
      },
      { threshold: 0.01, rootMargin: '120px 0px 120px 0px' },
    )
    observer.observe(element)

    const onScroll = () => {
      if (revealIfInView()) {
        observer.disconnect()
        window.removeEventListener('scroll', onScroll)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return elementRef
}
