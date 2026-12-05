import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'

type TrailPerson = { fullName: string; image: string }

const BG_COLORS = ['var(--orange)', 'var(--green)', 'var(--pink)']
const CARD_COUNT = 12

type Slot = {
  slot: HTMLDivElement
  box: HTMLDivElement
  token: number
}

/**
 * The team portraits that pop up along the cursor on the about hero.
 * Mirrors the original: one card every ~5% of the viewport travelled,
 * twelve cards recycled, each with a squash-and-settle entrance and a
 * 400ms trail behind the cursor.
 */
export default function PortraitTrail({
  people,
  hostRef,
}: {
  people: TrailPerson[]
  hostRef: RefObject<HTMLElement | null>
}) {
  const slotRefs = useRef<(HTMLDivElement | null)[]>([])
  const boxRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const host = hostRef.current
    if (!host || people.length === 0) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const slots = slotRefs.current
      .map((slot, index) => {
        const box = boxRefs.current[index]
        return slot && box ? { slot, box, token: 0 } : null
      })
      .filter((slot): slot is Slot => slot !== null)
    if (!slots.length) return

    const overlay = slots[0].slot.parentElement
    const desktop = window.matchMedia('(min-width: 1024px)')
    const stamps = new Map<Slot, number>()
    let running = false
    let dimmed = false
    let index = 0
    let lastX = 0
    let lastY = 0
    let interval = 0

    const hide = (entry: Slot, fast = false) => {
      if (!entry.slot.style.visibility || entry.slot.style.visibility === 'hidden') return
      stamps.delete(entry)
      entry.token++
      entry.slot.getAnimations().forEach((animation) => animation.cancel())
      entry.box.getAnimations().forEach((animation) => animation.cancel())
      entry.box.style.transform = ''
      const animation = entry.slot.animate(
        [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(0.2)' }],
        { duration: fast ? 260 : 500, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' },
      )
      const token = entry.token
      animation.onfinish = () => {
        if (entry.token !== token) return
        entry.slot.style.opacity = '0'
        entry.slot.style.transform = 'scale(1)'
        entry.slot.style.visibility = 'hidden'
        animation.cancel()
        stamps.delete(entry)
      }
    }

    const hideNow = (entry: Slot) => {
      entry.token++
      entry.slot.getAnimations().forEach((animation) => animation.cancel())
      entry.box.getAnimations().forEach((animation) => animation.cancel())
      entry.box.style.transform = ''
      entry.slot.style.opacity = '0'
      entry.slot.style.transform = 'scale(1)'
      entry.slot.style.visibility = 'hidden'
      stamps.delete(entry)
    }

    const show = (entry: Slot, x: number, y: number) => {
      entry.token++
      entry.slot.getAnimations().forEach((animation) => animation.cancel())
      entry.box.getAnimations().forEach((animation) => animation.cancel())
      const width = entry.box.offsetWidth
      const height = entry.box.offsetHeight
      entry.slot.style.left = `${x - width / 2}px`
      entry.slot.style.top = `${y - height / 2}px`
      entry.slot.style.zIndex = String(index + 1)
      entry.slot.style.opacity = '1'
      entry.slot.style.transform = 'scale(1)'
      entry.slot.style.visibility = 'visible'
      stamps.set(entry, performance.now())

      const fontSize = parseFloat(getComputedStyle(entry.box).fontSize) || 16
      const squash = fontSize * 1.5
      const scaleX = (width + squash) / width
      const scaleY = (height - squash * 0.33) / height
      entry.box.animate(
        [
          { transform: 'scale(1, 1)', offset: 0 },
          { transform: `scale(${scaleX}, ${scaleY})`, offset: 0.09, easing: 'cubic-bezier(0.33, 0, 0.67, 1)' },
          { transform: 'scale(1.032, 0.982)', offset: 0.26 },
          { transform: 'scale(0.989, 1.007)', offset: 0.46 },
          { transform: 'scale(1.005, 0.998)', offset: 0.68 },
          { transform: 'scale(1, 1)', offset: 1 },
        ],
        { duration: 980, easing: 'linear', fill: 'backwards' },
      )
    }

    const onMove = (event: MouseEvent) => {
      const target = event.target as Element | null
      const nextDim = Boolean(target?.closest?.('[data-cursor-dim]'))
      if (nextDim !== dimmed) {
        dimmed = nextDim
        overlay?.classList.toggle('is-dimmed', dimmed)
      }

      if (Math.hypot(event.clientX - lastX, event.clientY - lastY) <= window.innerWidth / 20) return
      lastX = event.clientX
      lastY = event.clientY

      const next = slots[index % slots.length]
      const previous = slots[(index - 6 + slots.length * 2) % slots.length]
      index++
      show(next, event.clientX, event.clientY)
      if (previous !== next) hide(previous, true)
    }

    const sweep = () => {
      const now = performance.now()
      stamps.forEach((stamped, entry) => {
        if (now - stamped > 400) hide(entry)
      })
    }

    const start = () => {
      if (running) return
      running = true
      host.addEventListener('mousemove', onMove)
      interval = window.setInterval(sweep, 100)
    }

    const stop = () => {
      if (!running) return
      running = false
      host.removeEventListener('mousemove', onMove)
      window.clearInterval(interval)
      slots.forEach(hideNow)
      stamps.clear()
      if (dimmed) {
        dimmed = false
        overlay?.classList.remove('is-dimmed')
      }
    }

    const sync = () => {
      if (desktop.matches) start()
      else stop()
    }

    sync()
    desktop.addEventListener('change', sync)
    return () => {
      stop()
      desktop.removeEventListener('change', sync)
    }
  }, [hostRef, people])

  return (
    <div className="portrait-trail" aria-hidden="true">
      {Array.from({ length: CARD_COUNT }).map((_, index) => {
        const person = people[index % people.length]
        return (
          <div
            key={index}
            ref={(element) => {
              slotRefs.current[index] = element
            }}
            className="portrait-trail__slot"
          >
            <div
              ref={(element) => {
                boxRefs.current[index] = element
              }}
              className="portrait-trail__box"
            >
              <div
                className="portrait-trail__card"
                style={{ backgroundColor: BG_COLORS[index % BG_COLORS.length] }}
              >
                <img src={person.image} alt="" loading="lazy" draggable={false} />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
