import { useEffect, useRef } from 'react'

function isInViewport(element, threshold = 0.15) {
  const rect = element.getBoundingClientRect()
  const windowHeight = window.innerHeight || document.documentElement.clientHeight
  const visibleHeight = Math.min(rect.bottom, windowHeight) - Math.max(rect.top, 0)
  const ratio = visibleHeight / Math.max(rect.height, 1)
  return ratio >= threshold && rect.bottom > 0 && rect.top < windowHeight
}

export function useScrollReveal(options = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const reveal = () => element.classList.add('revealed')

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          reveal()
          if (options.once !== false) {
            observer.unobserve(element)
          }
        } else if (options.once === false) {
          element.classList.remove('revealed')
        }
      },
      {
        threshold: options.threshold ?? 0.1,
        rootMargin: options.rootMargin ?? '0px 0px -80px 0px',
      },
    )

    observer.observe(element)

    if (isInViewport(element, options.threshold ?? 0.1)) {
      reveal()
    }

    return () => observer.disconnect()
  }, [options.once, options.threshold, options.rootMargin])

  return ref
}
