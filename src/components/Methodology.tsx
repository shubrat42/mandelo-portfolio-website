import { useRef } from 'react'
import { copy, type Lang } from '../content'
import { clamp, useScrollEffect } from '../hooks'

const colors = ['green', 'pink', 'orange']

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

export default function Methodology({ lang }: { lang: Lang }) {
  const stickyRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const t = copy[lang].method

  useScrollEffect(() => {
    const sticky = stickyRef.current
    const grid = gridRef.current
    if (!sticky || !grid) return
    if (window.innerWidth < 1024) {
      grid.querySelectorAll<HTMLElement>('.method-card-wrap').forEach((card) => {
        card.style.transform = ''
      })
      return
    }

    const stickyRect = sticky.getBoundingClientRect()
    const gridHeight = grid.offsetHeight
    const stickyTop = window.innerHeight * 0.15
    const containerTop = window.scrollY + stickyRect.top
    const start = containerTop - stickyTop
    const duration = Math.max(1, sticky.offsetHeight - gridHeight)
    const p = clamp((window.scrollY - start) / duration)
    const eased = easeOutCubic(p)

    grid.querySelectorAll<HTMLElement>('.method-card-wrap').forEach((card, i) => {
      const spread = (1 - i) * 443
      const x = (1 - eased) * spread
      const y = (1 - eased) * (124 + i * 8)
      const rot = (1 - eased) * [-5, 3.2, -2.2][i]
      card.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rot}deg)`
    })
  })

  return (
    <section className="method" id="methodology">
      <div className="container">
        <div className="method__head">
          <h2 className="title-h2 reveal">{t.title}</h2>
          <p className="body-m reveal" style={{ transitionDelay: '70ms' }}>{t.body}</p>
        </div>

        <div className="method__sticky" ref={stickyRef}>
          <div className="method__grid" ref={gridRef}>
            {t.cards.map((card, index) => (
              <div className="method-card-wrap" key={card.title} style={{ '--i': index } as React.CSSProperties}>
                <article className={`method-card method-card--${colors[index]}`}>
                  <div className="method-card__illus">
                    <img src={card.image} alt={card.alt} loading="lazy" />
                  </div>
                  <div className="method-card__content">
                    <h3 className="small-title-h1">{card.title}</h3>
                    <p className="body-m">{card.body}</p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
