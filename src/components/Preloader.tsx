import { useEffect, useRef } from 'react'

const CURTAIN_START = 'M 0 0 V 100 Q 50 100 100 100 V 0 z'
const CURTAIN_CURVE = [80, 100, 80]
const CURTAIN_GONE = [0, 0, 0]

const expoIn = (t: number) => (t === 0 ? 0 : Math.pow(2, 10 * t - 10))
const expoOut = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))

type Point = [number, number, number]

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const path = pathRef.current
    if (!root || !path) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete()
      return
    }

    document.documentElement.classList.add('preloader-active')
    window.scrollTo(0, 0)

    const timers: number[] = []
    let raf = 0
    let current: Point = [100, 100, 100]

    const animatePath = (to: Point, duration: number, ease: (t: number) => number) => {
      cancelAnimationFrame(raf)
      const from = current
      const started = performance.now()
      const step = (now: number) => {
        const t = Math.min(1, (now - started) / duration)
        const e = ease(t)
        current = [
          from[0] + (to[0] - from[0]) * e,
          from[1] + (to[1] - from[1]) * e,
          from[2] + (to[2] - from[2]) * e,
        ]
        path.setAttribute('d', `M 0 0 V ${current[0]} Q 50 ${current[1]} 100 ${current[2]} V 0 z`)
        if (t < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }

    path.setAttribute('d', CURTAIN_START)
    raf = requestAnimationFrame(() => root.classList.add('is-entering'))

    timers.push(window.setTimeout(() => root.classList.add('is-orange'), 1000))
    timers.push(window.setTimeout(() => root.classList.add('is-pink'), 1700))
    timers.push(
      window.setTimeout(() => {
        root.classList.add('is-leaving')
        animatePath(CURTAIN_CURVE as Point, 600, expoIn)
      }, 2100),
    )
    timers.push(window.setTimeout(() => animatePath(CURTAIN_GONE as Point, 800, expoOut), 2700))
    timers.push(
      window.setTimeout(() => {
        root.classList.add('is-done')
        document.documentElement.classList.remove('preloader-active')
        onComplete()
      }, 3500),
    )

    return () => {
      timers.forEach(window.clearTimeout)
      cancelAnimationFrame(raf)
      document.documentElement.classList.remove('preloader-active')
    }
  }, [onComplete])

  return (
    <div className="preloader" ref={rootRef} aria-hidden="true">
      <div className="preloader__bg">
        <svg className="preloader__curtain" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path ref={pathRef} className="preloader__curtain-path" fill="#0A1105" d={CURTAIN_START} />
        </svg>
      </div>

      <div className="preloader__greeting">
        <div className="preloader__greeting-wrapper">
          <span className="preloader__greeting-text">
            <span className="preloader__word" style={{ '--enter-delay': '0s', '--leave-delay': '0.3s' } as React.CSSProperties}>
              Hey,
            </span>{' '}
            <span className="preloader__word" style={{ '--enter-delay': '0.15s', '--leave-delay': '0.15s' } as React.CSSProperties}>
              we&rsquo;re
            </span>
          </span>
          <span className="preloader__logo-slot">
            <span
              className="preloader__logo-move"
              style={{ '--enter-delay': '0.3s', '--leave-delay': '0s' } as React.CSSProperties}
            >
              <span className="preloader__logo" aria-label="Mandelo" />
            </span>
          </span>
        </div>
      </div>
    </div>
  )
}
