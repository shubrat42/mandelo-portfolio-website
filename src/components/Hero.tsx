import { useRef } from 'react'
import { heroCards } from '../content'
import { copy, type Lang } from '../content'
import { useScrollEffect } from '../hooks'

const cardLinks = [
  '/werk/reco',
  '/werk/fish-tales',
  '/werk/aerodynamics',
  '/werk/aerodynamics',
  '/werk/body-clinic',
  '/werk/reco',
]

export default function Hero({ lang }: { lang: Lang }) {
  const heroRef = useRef<HTMLElement>(null)
  const t = copy[lang].hero

  useScrollEffect(() => {
    heroRef.current?.style.setProperty('--scrollY', String(window.scrollY))
  })

  const onPointerMove = (event: React.PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    const el = heroRef.current
    if (!el) return
    el.style.setProperty('--mx', String(event.clientX / window.innerWidth - 0.5))
    el.style.setProperty('--my', String(event.clientY / window.innerHeight - 0.5))
  }

  const onPointerLeave = () => {
    const el = heroRef.current
    if (!el) return
    el.style.setProperty('--mx', '0')
    el.style.setProperty('--my', '0')
  }

  return (
    <section className="hero" id="top" ref={heroRef} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <div className="hero__pattern" aria-hidden="true">
        <svg width="100%" height="100%" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <path
            d="M1656.74 678.125L1436.97 599.459C1434.11 598.438 1430.92 599.404 1429.09 601.845L1265.28 819.97L1265.27 820.002L1253.54 815.804L1564.34 -52.4627C1565.64 -56.0924 1563.77 -60.0802 1560.17 -61.3696L1180.19 -197.383C1177.34 -198.405 1174.14 -197.438 1172.31 -194.997L591.349 578.746L579.615 574.546L890.402 -293.698C891.702 -297.328 889.835 -301.315 886.233 -302.605L506.252 -438.618C503.399 -439.64 500.207 -438.673 498.374 -436.232L-82.5878 337.511L-94.3216 333.311L216.465 -534.933C217.765 -538.563 215.898 -542.55 212.296 -543.84L-167.684 -679.84C-170.538 -680.861 -173.729 -679.895 -175.562 -677.454L-583.98 -133.528C-586.805 -129.765 -585.206 -124.344 -580.807 -122.769L-361.037 -44.1026C-358.184 -43.0812 -354.992 -44.0476 -353.16 -46.488L-189.355 -264.613L-189.343 -264.645L-177.615 -260.447L-488.401 607.792C-489.7 611.421 -487.833 615.409 -484.231 616.698L-104.251 752.712C-101.397 753.733 -98.2052 752.767 -96.3726 750.326L484.588 -23.4122L496.322 -19.2123L185.536 849.027C184.237 852.656 186.104 856.644 189.706 857.933L569.687 993.947C572.541 994.969 575.732 994.002 577.565 991.561L1158.53 217.823L1170.26 222.023L859.474 1090.26C858.175 1093.89 860.041 1097.88 863.644 1099.17L1243.61 1235.2C1246.47 1236.22 1249.66 1235.25 1251.49 1232.81L1659.91 688.884C1662.73 685.122 1661.14 679.7 1656.74 678.125Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="hero__cards" aria-label="Selected work">
        {heroCards.map((card, index) => (
          <div key={card.position} className={`hero-card hero-card--${card.position} hero-card--${index + 1}`}>
            <a href={cardLinks[index]} aria-label={card.alt}>
              <span className="hero-card__inner">
                <img src={card.src} alt={card.alt} loading={index < 2 ? 'eager' : 'lazy'} />
              </span>
            </a>
          </div>
        ))}
      </div>

      <div className="hero__content">
        <h1 className="hero__title">
          {t.words.map((word, index) => (
            <span className="word-mask" key={word} style={{ '--word-i': index } as React.CSSProperties}>
              <span className="word">{word}</span>
            </span>
          ))}
        </h1>
        <p className="hero__subtitle">{t.subtitle}</p>
      </div>
    </section>
  )
}
