import { useEffect } from 'react'

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))

/** Calls back on every animation frame only while the page is scrolling. */
export function useScrollEffect(effect: () => void) {
  useEffect(() => {
    let frame = 0
    let queued = false
    const run = () => {
      queued = false
      effect()
    }
    const onScroll = () => {
      if (!queued) {
        queued = true
        frame = requestAnimationFrame(run)
      }
    }
    const onResize = () => onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(frame)
    }
  }, [effect])
}

/** Adds `is-inview` to all `.reveal` elements as they enter the viewport. */
export function useRevealObserver(dependency?: unknown) {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>('.reveal'))
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-inview'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            ;(entry.target as HTMLElement).classList.add('is-inview')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [dependency])
}

/** True when the user prefers reduced motion. */
export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
