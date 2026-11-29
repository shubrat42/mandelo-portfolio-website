import { useRef } from 'react'
import { copy, projects, type Lang } from '../content'
import { clamp, useScrollEffect } from '../hooks'
import { ArrowIcon, MouseIcon } from './Icons'

const cardMotion = {
  nl: { rotations: [2.8, 3, -2.2, 2.4, -3], offsets: [-10, -8, 6, -4, 10] },
  en: { rotations: [3, -2.2, 2.4, -3], offsets: [-8, 6, -4, 10] },
}

export default function SelectedWork({ lang }: { lang: Lang }) {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<SVGCircleElement>(null)
  const cursorRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const t = copy[lang].work
  const visibleProjects = lang === 'en'
    ? projects
        .filter((project) => project.href !== '/werk/companial')
        .map((project) => ({ ...project, href: project.href.replace('/werk/', '/en/work/') }))
    : projects
  const motion = cardMotion[lang]

  useScrollEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return
    const rect = section.getBoundingClientRect()
    const top = window.scrollY + rect.top
    const start = top - window.innerHeight
    const duration = section.offsetHeight + window.innerHeight
    const p = clamp((window.scrollY - start) / duration)

    const travel = Math.max(0, track.scrollWidth - window.innerWidth)
    track.style.transform = `translate3d(${-p * travel}px, 0, 0)`

    const cards = track.querySelectorAll<HTMLElement>('.work-card')
    cards.forEach((card, i) => {
      const rot = (motion.rotations[i] ?? 0) * (1 - p * 0.7)
      const y = (motion.offsets[i] ?? 0) * (1 - p * 0.45)
      card.style.transform = `translateY(${y}px) rotate(${rot}deg) scale(.95)`
    })

    if (barRef.current) {
      const circumference = 175.929
      barRef.current.style.strokeDashoffset = String(circumference * (1 - p))
    }
    if (titleRef.current) {
      titleRef.current.style.setProperty('--work-p', String(p))
    }
  })

  const onPointerMove = (event: React.PointerEvent) => {
    if (!cursorRef.current || event.pointerType !== 'mouse') return
    cursorRef.current.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`
  }

  return (
    <section className="work" id="werk" ref={sectionRef}>
      <div className="work__stage">
        <h2 className="work__title reveal" ref={titleRef}>
          {t.titleA} <span>{t.titleB}</span>
        </h2>

        <div
          className="work__track"
          ref={trackRef}
          onPointerMove={onPointerMove}
          onPointerEnter={(event) => {
            if (event.pointerType === 'mouse') cursorRef.current?.classList.add('is-visible')
          }}
          onPointerLeave={() => cursorRef.current?.classList.remove('is-visible')}
        >
          {visibleProjects.map((project, index) => (
            <div className="work-card" key={project.title}>
              <a
                className="work-card__link"
                href={project.href}
                aria-label={`${project.title} — ${lang === 'en' ? 'view project' : 'bekijk project'}`}
              >
                <div className="work-card__image">
                  <img src={project.image} alt={`${project.title}: coverbeeld van de case`} loading={index === 0 ? 'eager' : 'lazy'} />
                  <div className="case-card-overlay" />
                  <div className="work-card__tags">
                    {project.tags.map((tag) => (
                      <span className="tag small-title-h6" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="work-card__footer">
                    <h3 className="small-title-h2">{project.title}</h3>
                    <span className="card-arrow">
                      <ArrowIcon />
                    </span>
                  </div>
                </div>
              </a>
            </div>
          ))}
        </div>

        <div className="work__progress" aria-hidden="true" title={t.progressLabel}>
          <svg width="64" height="64" viewBox="0 0 64 64" className="progress-ring">
            <circle cx="32" cy="32" r="28" fill="none" stroke="#B4B4A6" strokeWidth="1" opacity="0.3" />
            <circle
              cx="32"
              cy="32"
              r="28"
              fill="none"
              stroke="#66C974"
              strokeWidth="3"
              strokeDasharray="175.929"
              strokeDashoffset="175.929"
              strokeLinecap="round"
              ref={barRef}
            />
          </svg>
          <span className="work__mouse">
            <MouseIcon />
          </span>
        </div>

        <div className="work-cursor" ref={cursorRef} aria-hidden="true">
          View
        </div>
      </div>
    </section>
  )
}
