import { copy, type Lang } from '../content'
import { ArrowIcon } from './Icons'

export default function Technology({ lang }: { lang: Lang }) {
  const t = copy[lang].tech

  return (
    <section className="tech" id="technology">
      <div className="container overflow-clip">
        <div className="tech__grid">
          <div className="tech__media reveal">
            <div className="tech__image">
              <div className="tech__image-clip">
                <img src="/images/tech-team.jpg" alt={lang === 'nl' ? "Twee collega's overleggen met een laptop" : 'Two colleagues discussing with a laptop'} loading="lazy" />
              </div>
            </div>
          </div>
          <div className="tech__text">
            <h2 className="title-h6 reveal">{t.title}</h2>
            <p className="body-m reveal" style={{ transitionDelay: '80ms' }}>{t.body}</p>
            <a href="#contact" className="arrow-link reveal" style={{ transitionDelay: '150ms' }}>
              <span className="arrow-link__bg" />
              <span className="arrow-link__icon">
                <ArrowIcon />
              </span>
              <span className="arrow-link__text small-title-h5">{t.cta}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
