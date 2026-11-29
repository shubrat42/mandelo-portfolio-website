import { copy, type Lang } from '../content'
import { ArrowIcon } from './Icons'

export default function Intro({ lang }: { lang: Lang }) {
  const t = copy[lang].intro

  return (
    <section className="intro" id="diensten">
      <div className="container">
        <div className="intro__grid">
          <h2 className="intro__title reveal">
            {t.titleA}
            <br />
            {t.titleB}
            <span>{t.accent}</span>
          </h2>
          <div className="intro__text">
            <p className="body-m reveal" style={{ transitionDelay: '80ms' }}>{t.body}</p>
            <a href="#technology" className="arrow-link reveal" style={{ transitionDelay: '160ms' }}>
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
