import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react'

export type PageTransitionHandle = {
  play: (callbacks?: { onCovered?: () => void; onDone?: () => void }) => void
}

const layers = ['page-curtain--green', 'page-curtain--orange', 'page-curtain--pink']

const PageTransition = forwardRef<PageTransitionHandle>(function PageTransition(_, ref) {
  const rootRef = useRef<HTMLDivElement>(null)
  const timers = useRef<number[]>([])
  const busy = useRef(false)

  useEffect(() => {
    return () => {
      timers.current.forEach(window.clearTimeout)
      document.documentElement.classList.remove('page-transition-active')
    }
  }, [])

  useImperativeHandle(ref, () => ({
    play(callbacks) {
      const root = rootRef.current
      if (!root || busy.current) return
      busy.current = true
      const curtainEls = Array.from(root.querySelectorAll<HTMLElement>('.page-curtain'))

      timers.current.forEach(window.clearTimeout)
      timers.current = []

      root.classList.remove('is-rising', 'is-revealing')
      curtainEls.forEach((el) => {
        el.style.transition = 'none'
        el.style.transform = 'translateY(114%)'
      })

      document.documentElement.classList.add('page-transition-active')
      root.classList.add('is-active')

      requestAnimationFrame(() => {
        curtainEls.forEach((el) => {
          el.style.transition = ''
          el.style.transform = ''
        })
        requestAnimationFrame(() => root.classList.add('is-rising'))
      })

      timers.current.push(window.setTimeout(() => callbacks?.onCovered?.(), 1500))
      timers.current.push(window.setTimeout(() => root.classList.add('is-revealing'), 1720))
      timers.current.push(
        window.setTimeout(() => {
          root.classList.remove('is-active', 'is-rising', 'is-revealing')
          document.documentElement.classList.remove('page-transition-active')
          busy.current = false
          callbacks?.onDone?.()
        }, 2620),
      )
    },
  }))

  return (
    <div className="page-transition" ref={rootRef} aria-hidden="true">
      {layers.map((layer) => (
        <div className={`page-curtain ${layer}`} key={layer} />
      ))}
    </div>
  )
})

export default PageTransition
