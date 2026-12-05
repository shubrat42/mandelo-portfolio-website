import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import type { CSSProperties, FormEvent, ReactNode } from 'react'
import { ArrowIcon, ExternalArrow } from '../components/Icons'
import PortraitTrail from '../components/PortraitTrail'
import Clients from '../components/Clients'
import { disciplines } from './data'
import { aboutContent, caseDetails, servicePages, updateEntries, workTiles } from './ogContent'
import { enAbout, enCaseDetails, enDisciplines, enDisciplineLinks, enLegal, enServicePages, enUpdates, enWorkTiles } from './ogContentEn'
import { legalContent } from './legalContent'
import { siteCopy, useSiteLang, localePath } from './i18n'
import type { Lang } from '../content'

/* ------------------------------------------------------------------
   Shared bits
------------------------------------------------------------------- */

function Arrow() {
  return (
    <span className="page-arrow" aria-hidden="true">
      <ArrowIcon />
    </span>
  )
}

function Pattern({ dark = false }: { dark?: boolean }) {
  return <div className={`page-hero__pattern ${dark ? 'is-dark' : ''}`} aria-hidden="true" />
}

function HeroWord({ word, index }: { word: string; index: number }) {
  return (
    <span className="about-hero__word-mask">
      <span className="about-hero__word" style={{ '--i': index } as CSSProperties}>{word}</span>
    </span>
  )
}

const caseMeta: Record<Lang, Record<string, { subtitle: string; tags: string[]; year: string }>> = {
  nl: {
    'body-clinic': { subtitle: 'De kwaliteit van de kliniek, voelbaar in elke klik', tags: ['UX', 'UI'], year: '2025' },
    companial: { subtitle: '', tags: ['UX', 'UI', 'Strategy', 'Branding'], year: '2026' },
    reco: { subtitle: 'Eén merk voor twintig vestigingen', tags: ['Branding', 'UX', 'UI', 'Marketing'], year: '2025' },
    'fish-tales': { subtitle: 'Seafood with a story', tags: ['UX', 'UI', 'E-commerce'], year: '2025' },
    aerodynamics: { subtitle: 'Smooth journeys. Private skies.', tags: ['Branding', 'UX', 'UI'], year: '2024' },
  },
  en: {
    'body-clinic': { subtitle: 'The clinic’s quality, felt in every click', tags: ['UX', 'UI'], year: '2025' },
    reco: { subtitle: 'One brand for twenty locations', tags: ['Branding', 'UX', 'UI', 'Marketing'], year: '2025' },
    'fish-tales': { subtitle: 'Seafood with a story', tags: ['UX', 'UI', 'E-commerce'], year: '2025' },
    aerodynamics: { subtitle: 'Smooth journeys. Private skies.', tags: ['Branding', 'UX', 'UI'], year: '2024' },
  },
}

const workCover = (slug: string, lang: Lang) => (lang === 'en' ? enWorkTiles : workTiles).find((tile) => tile.href.endsWith(`/${slug}`))?.image ?? ''

const disciplineLinks: Record<string, string> = {
  'Merkstrategie': 'merkstrategie',
  'Positionering': 'positionering',
  'Merkarchitectuur': 'merkarchitectuur',
  'Missie en visie': 'missie-en-visie',
  'Merkwaarden': 'merkwaarden',
  'Doelgroepen en klantreis': 'doelgroepen-en-klantreis',
  'Merkconcept': 'merkconcept',
  'Logo en visuele identiteit': 'visuele-identiteit',
  'Beeldtaal': 'beeldtaal',
  'Designsysteem': 'designsysteem',
  'Brand guidelines': 'brand-guidelines',
  'Templates voor presentaties, documenten en social': 'templates',
  'Structuur en UX': 'structuur-en-ux',
  'UI-design': 'ui-design',
  'Websiteontwikkeling': 'websiteontwikkeling',
  'Multisite': 'multisite',
  'E-commerce': 'e-commerce',
  'Contentmigratie': 'contentmigratie',
  'Integraties': 'integraties',
  'Digitale platformen': 'digitale-platformen',
  'Design': 'design',
  'Development': 'development',
  'PR en social media': 'pr-en-social-media',
  'SEO en GEO': 'seo-en-geo',
  'Content-automatisering': 'content-automatisering',
  'Data en rapportage': 'data-en-rapportage',
  'Hosting en beheer': 'hosting-en-beheer',
}

const disciplineImages: Record<string, string> = {
  Strategy: '/images/services/discipline-strategy.webp',
  Brand: '/images/services/discipline-brand.jpg',
  Digital: '/images/services/discipline-digital.jpg',
  Growth: '/images/services/discipline-growth.png',
}

/* Scroll progress that writes --p on an element. */
function usePinProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const update = () => {
      raf = 0
      const rect = el.getBoundingClientRect()
      const total = el.offsetHeight - window.innerHeight
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0
      el.style.setProperty('--p', p.toFixed(4))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
  return ref
}

/* ------------------------------------------------------------------
   Diensten
------------------------------------------------------------------- */

function DisciplinePanel({ item, index }: { item: (typeof disciplines)[number]; index: number }) {
  const lang = useSiteLang()
  const links = lang === 'en' ? enDisciplineLinks : disciplineLinks
  const t = siteCopy[lang].services
  const image = disciplineImages[item.title]
  return (
    <article className="discipline-panel" data-theme={item.title.toLowerCase()}>
      <div className="discipline-panel__inner">
        <div className="discipline-panel__top">
          <span className="discipline-panel__num">{item.number}</span>
          <h2 className="discipline-panel__title">{item.title}</h2>
        </div>
        <div className="discipline-panel__grid">
          <div className="discipline-panel__media">
            <img src={image} alt={`${item.title}: Mandelo in de praktijk`} loading={index === 0 ? 'eager' : 'lazy'} />
            <span className="discipline-panel__media-tag">{item.number} / 04</span>
          </div>
          <div className="discipline-panel__copy">
            <p className="body-m">{item.intro}</p>
            <ul className="discipline-panel__list">
              {item.items.map((label) => (
                <li key={label}>
                  <a href={links[label] ? localePath(`/diensten/${links[label]}`, lang) : localePath('/diensten', lang)}>
                    <span>{label}</span>
                    <ArrowIcon />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  )
}

const selectedCaseOrder = ['fish-tales', 'aerodynamics', 'body-clinic', 'reco']

function SelectedWorkRail() {
  const lang = useSiteLang()
  const t = siteCopy[lang].services
  const allCases = lang === 'en' ? enCaseDetails : caseDetails
  const cases = selectedCaseOrder
    .map((slug) => allCases.find((project) => project.slug === slug))
    .filter((project): project is (typeof allCases)[number] => Boolean(project))
  const wrapRef = usePinProgress<HTMLDivElement>()
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = wrapRef.current
    const track = trackRef.current
    if (!el || !track) return
    let raf = 0
    const update = () => {
      raf = 0
      const rect = el.getBoundingClientRect()
      const total = el.offsetHeight - window.innerHeight
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0
      const shift = Math.max(0, track.scrollWidth - window.innerWidth + window.innerWidth * 0.24)
      track.style.transform = `translate3d(${-p * shift}px, 0, 0)`
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [wrapRef])

  return (
    <section className="work-rail" ref={wrapRef} aria-label="Selected work">
      <div className="work-rail__sticky">
        <div className="work-rail__head">
          <p className="eyebrow">{t.selectedWork}</p>
          <h2>Selected <span className="serif">work</span></h2>
        </div>
        <div className="work-rail__track" ref={trackRef}>
          {cases.map((project, index) => (
            <a className="work-rail__card" href={localePath(`/werk/${project.slug}`, lang)} key={project.slug}>
              <div className="work-rail__media">
                <img src={workCover(project.slug, lang)} alt={`${project.title}: cover`} loading="lazy" />
                <div className="work-rail__tags">
                  {caseMeta[lang][project.slug].tags.map((tag) => <span className="tag small-title-h6" key={tag}>{tag}</span>)}
                </div>
                <div className="work-rail__footer">
                  <span className="small-title-h1">{project.title}</span>
                  <span className="card-arrow"><ArrowIcon /></span>
                </div>
              </div>
              <span className="work-rail__index">0{index + 1} / 04</span>
            </a>
          ))}
        </div>
        <div className="work-rail__progress"><span /></div>
      </div>
    </section>
  )
}

export function ServicesPage() {
  const lang = useSiteLang()
  const t = siteCopy[lang].services
  const items = lang === 'en' ? enDisciplines : disciplines
  const portrait = '/images/team/person-d72c00a886.webp'
  return (
    <main className="page page-services">
      <section className="page-hero page-hero--cream">
        <Pattern />
        <div className="page-hero__center">
          <h1 className="page-display page-display--hero">
            Let&apos;s create
            <br />
            some
            <span className="inline-media inline-media--services">
              <img src="/images/pages/services-laptop.jpg" alt="Aerodynamics: website op een laptop" />
            </span>
            <br />
            chemistry
          </h1>
          <p className="page-serif page-hero__sub">{t.sub}</p>
        </div>
      </section>

      <div className="page-sheet">
        <section className="page-section page-section--first">
          <div className="page-intro-grid">
            <p className="eyebrow reveal">Digital Customer Experience</p>
            <h2 className="page-statement reveal">{t.statement}</h2>
            <div className="page-intro-copy reveal">
              <p className="body-m">{t.intro}</p>
              <a href={localePath('/contact', lang)} className="pill-link">
                <span className="small-title-h2">{t.cta}</span>
                <Arrow />
              </a>
            </div>
          </div>
        </section>

        <div className="discipline-panels">
          {items.map((item, index) => (
            <DisciplinePanel item={item} index={index} key={item.title} />
          ))}
        </div>

        <SelectedWorkRail />

        <section className="dcx-practice">
          <div className="dcx-practice__media">
            <img src={portrait} alt="Portret van David Mouw, Mandelo" loading="lazy" />
            <span className="dcx-practice__badge">DCX in de praktijk</span>
          </div>
          <div className="dcx-practice__copy">
            <p className="eyebrow">{t.practiceEyebrow}</p>
            <h2>{t.practiceTitle}</h2>
            <a href={localePath('/werk', lang)} className="pill-link pill-link--light">
              <span className="small-title-h2">{t.viewWork}</span>
              <Arrow />
            </a>
          </div>
        </section>

        <Clients lang={lang} />
      </div>
    </main>
  )
}

/* ------------------------------------------------------------------
   Diensten detail
------------------------------------------------------------------- */

function ServiceSteps({ steps }: { steps: { n: string; title: string; text: string; image: string }[] }) {
  const lang = useSiteLang()
  const wrapRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const track = trackRef.current
    if (!wrap || !track) return
    let raf = 0
    const update = () => {
      raf = 0
      const rect = wrap.getBoundingClientRect()
      const total = wrap.offsetHeight - window.innerHeight
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0
      const shift = Math.max(0, track.scrollWidth - window.innerWidth + window.innerWidth * 0.18)
      track.style.transform = `translate3d(${-p * shift}px, 0, 0)`
      wrap.style.setProperty('--p', p.toFixed(4))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="sd-steps" ref={wrapRef}>
      <div className="sd-steps__sticky">
        <div className="sd-steps__track" ref={trackRef}>
          {steps.map((step, index) => (
            <div className="sd-step" key={step.n}>
              <div className="sd-step__content">
                <span className="sd-step__number">{step.n}</span>
                <div className="sd-step__card">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </div>
              <div className="sd-step__image">
                {step.image && <img src={step.image} alt={`${step.title}: Mandelo aan het werk`} loading={index === 0 ? 'eager' : 'lazy'} />}
              </div>
            </div>
          ))}
        </div>
        <div className="sd-steps__progress"><span /></div>
        <p className="sd-steps__label">{siteCopy[lang].service.approach}</p>
      </div>
    </section>
  )
}

export function ServiceDetailPage({ slug }: { slug: string }) {
  const lang = useSiteLang()
  const t = siteCopy[lang].service
  const pages = lang === 'en' ? enServicePages : servicePages
  const service = pages.find((item) => item.slug === slug)
  if (!service) return <NotFoundPage />
  const others = pages.filter((item) => item.slug !== service.slug).slice(0, 3)
  const link = (path: string) => localePath(path, lang)

  return (
    <main className="page page-service-detail">
      <header className="sd-hero">
        <a className="sd-back body-s" href={link('/diensten')}>← {t.back}</a>
        <div className="sd-hero__grid">
          <h1 className="sd-hero__title">{service.title}</h1>
          <div className="sd-hero__side">
            <p className="page-serif sd-hero__sub">{service.subtitle}</p>
            <a className="cta-portrait" href={link('/contact')}>
              <img src={service.portrait} alt={`${t.plan} Mandelo`} loading="eager" />
              <span className="cta-portrait__label">{t.plan}</span>
            </a>
          </div>
        </div>
        <div className="sd-hero__media">
          <img src={service.hero} alt={`${service.title}: Mandelo`} loading="eager" />
        </div>
      </header>

      <section className="sd-intro">
        <div className="sd-intro__title">
          <p className="eyebrow">{t.why} {lang === 'en' ? service.title : service.title.toLowerCase()}</p>
          <h2>{service.introTitle}</h2>
        </div>
        <div className="sd-intro__copy">
          {service.paragraphs.map((paragraph, index) => (
            <p className={paragraph.lead ? 'sd-lead' : 'body-m'} key={index}>{paragraph.text}</p>
          ))}
          <a href={link('/contact')} className="pill-link">
            <span className="small-title-h2">{t.plan}</span>
            <Arrow />
          </a>
        </div>
      </section>

      <ServiceSteps steps={service.steps} />

      <section className="sd-benefits">
        <h2>{service.benefitsTitle}</h2>
        <div className="sd-benefits__grid">
          {service.benefits.map((benefit, index) => (
            <article className={`sd-benefit sd-benefit--${index}`} data-dark="" key={benefit.n}>
              <span className="sd-benefit__num">{benefit.n}</span>
              <h3>{benefit.title}</h3>
              <p>{benefit.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sd-faq">
        <div className="sd-faq__head">
          <h2>FAQ</h2>
          <p className="body-m">{t.faqLead} {lang === 'en' ? service.title : service.title.toLowerCase()}.</p>
          <a className="text-link body-s" href={link('/contact')}>{t.faqCta} <ExternalArrow size={9} /></a>
        </div>
        <div className="sd-faq__list">
          {service.faq.map((item, index) => (
            <details className="sd-faq__item" key={item.q} open={index === 0}>
              <summary>
                <span>{item.q}</span>
                <span className="sd-faq__icon" aria-hidden="true" />
              </summary>
              <div className="sd-faq__answer">
                {item.a.map((paragraph, i) => <p className="body-m" key={i}>{paragraph}</p>)}
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="sd-more">
        <p className="eyebrow">{t.more}</p>
        <div className="sd-more__grid">
          {others.map((item) => (
            <a className="sd-more__card" href={link(`/diensten/${item.slug}`)} key={item.slug}>
              <span className="small-title-h1">{item.title}</span>
              <span className="body-s">{item.subtitle}</span>
              <span className="card-arrow"><ArrowIcon /></span>
            </a>
          ))}
        </div>
      </section>
    </main>
  )
}

/* ------------------------------------------------------------------
   Over ons
------------------------------------------------------------------- */

export function AboutPage() {
  const lang = useSiteLang()
  const t = siteCopy[lang].about
  const data = lang === 'en' ? enAbout : aboutContent
  const collageRef = usePinProgress<HTMLDivElement>()
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    let raf = 0
    const update = () => {
      raf = 0
      const height = hero.offsetHeight || window.innerHeight
      const progress = Math.min(1, Math.max(0, window.scrollY / height))
      hero.style.setProperty('--hp', progress.toFixed(4))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <main className="page page-about">
      <section className="page-hero page-hero--dark about-hero" ref={heroRef}>
        <div className="about-hero__stage">
          <Pattern dark />
          <div className="page-hero__center about-hero__content">
            <h1 className="page-display page-display--hero page-display--light about-hero__title">
              <span className="about-hero__line">
                <span className="about-hero__word" style={{ '--i': 0 } as CSSProperties}>The</span>{' '}
                <span className="about-hero__word" style={{ '--i': 1 } as CSSProperties}>people</span>
              </span>
              <span className="about-hero__line">
                <span className="about-hero__word" style={{ '--i': 2 } as CSSProperties}>behind</span>
                <span className="inline-media inline-media--about" data-cursor-dim="" style={{ '--i': 3 } as CSSProperties}>
                  <img src="/images/pages/about-team.jpg" alt="Mandelo team in conversation" />
                </span>
              </span>
              <span className="about-hero__line">
                <span className="about-hero__word" style={{ '--i': 4 } as CSSProperties}>our</span>{' '}
                <span className="about-hero__word" style={{ '--i': 5 } as CSSProperties}>magic</span>
              </span>
            </h1>
            <p className="page-serif page-hero__sub page-hero__sub--light about-hero__sub">
              {t.sub.split(' ').map((word, index) => (
                <Fragment key={`${word}-${index}`}>
                  <HeroWord word={word} index={23 + index} />{' '}
                </Fragment>
              ))}
            </p>
          </div>
          <div className="about-hero__backdrop" aria-hidden="true" />
        </div>
        <PortraitTrail people={data.team} hostRef={heroRef} />
      </section>

      <div className="page-sheet">
        <section className="page-section page-section--first">
          <div className="about-intro">
            <p className="eyebrow reveal">{t.introEyebrow}</p>
            <h2 className="page-statement reveal">{t.introLead}</h2>
            <div className="about-intro__copy reveal">
              {t.intro.map((paragraph) => <p className="body-m" key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </section>

        <div className="about-collage" ref={collageRef}>
          <div className="about-collage__sticky">
            <div className="about-collage__col about-collage__col--1">
              <figure className="about-collage__item about-collage__item--3">
                <img src="/images/pages/about-team.jpg" alt="Mandelo team at the meeting table" loading="lazy" />
              </figure>
              {data.collage.slice(0, 3).map((img, i) => (
                <figure className={`about-collage__item about-collage__item--${i}`} key={img.src}>
                  <img src={img.src} alt={img.alt} loading="lazy" />
                </figure>
              ))}
            </div>
            <div className="about-collage__col about-collage__col--2">
              <p className="about-collage__word">Creative<br />Lab</p>
              {data.collage.slice(3, 5).map((img, i) => (
                <figure className={`about-collage__item about-collage__item--${i + 3}`} key={img.src}>
                  <img src={img.src} alt={img.alt} loading="lazy" />
                </figure>
              ))}
            </div>
            <div className="about-collage__col about-collage__col--3">
              {data.collage.slice(5, 7).map((img, i) => (
                <figure className={`about-collage__item about-collage__item--${i + 5}`} key={img.src}>
                  <img src={img.src} alt={img.alt} loading="lazy" />
                </figure>
              ))}
              <figure className="about-collage__item about-collage__item--2">
                <img src="/images/pages/updates-2.jpg" alt="Mandelo team in conversation" loading="lazy" />
              </figure>
              <p className="about-collage__meta">Amersfoort, since 2014</p>
            </div>
          </div>
        </div>

        <section className="about-manifesto">
          <p className="eyebrow reveal">{t.manifestoEyebrow}</p>
          <h2 className="about-manifesto__title reveal">{t.manifestoTitle}</h2>
          <div className="about-manifesto__copy reveal">
            {t.manifesto.map((paragraph) => <p className="body-m" key={paragraph}>{paragraph}</p>)}
          </div>
        </section>

        <section className="about-values">
          <div className="about-values__head">
            <p className="eyebrow">{t.valuesEyebrow}</p>
            <h2>{t.valuesTitleA}<br />{t.valuesTitleB}</h2>
            <p className="body-m">{t.valuesLead}</p>
          </div>
          <div className="about-values__cards">
            {data.values.map((value, index) => (
              <article className={`about-value about-value--${value.color}`} key={value.title}>
                <div className="about-value__media">
                  <img src={value.image} alt={value.title} loading="lazy" />
                </div>
                <div className="about-value__body">
                  <span className="about-value__num">0{index + 1}</span>
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="about-marquee" aria-hidden="true">
          <div className="about-marquee__track">
            {Array.from({ length: 4 }).map((_, i) => (
              <span key={i}>
                Digital made human
                <em>✳</em>
                <img src={data.marquee[i % data.marquee.length]} alt="" loading="lazy" />
              </span>
            ))}
          </div>
        </div>

        <section className="about-team">
          <div className="about-team__stage">
            <h2 className="about-team__title" aria-hidden="true">{t.team}</h2>
            <p className="eyebrow about-team__eyebrow">{t.team}</p>
            <div className="about-team__grid">
              {data.team.map((person, index) => (
                <article className={`about-person about-person--${index % 4}`} key={person.fullName}>
                  <div className="about-person__image">
                    <img src={person.image} alt={`Portrait of ${person.fullName}, Mandelo`} loading="lazy" />
                    <span className="about-person__name">{person.name}</span>
                  </div>
                  <p className="about-person__role">{person.role}</p>
                </article>
              ))}
              <a href={localePath('/contact', lang)} className="about-join">
                <div>
                  <p className="small-title-h1">{t.join}</p>
                  <span className="about-join__link">{t.joinLink} <ExternalArrow size={10} /></span>
                </div>
              </a>
            </div>
          </div>
        </section>

        <Clients lang={lang} />
      </div>
    </main>
  )
}

/* ------------------------------------------------------------------
   Werk
------------------------------------------------------------------- */

// Column speeds and starting offsets copied from the original work canvas.
const WORK_SPEEDS = [0.64, 0.72, 0.8, 0.94]
const WORK_OFFSETS = [0.6, 0.56, 0.63, 0.58]

const seededRandom = (initial: number) => {
  let seed = initial
  return () => {
    seed = (48271 * seed) % 0x7fffffff
    if (seed <= 0) seed += 0x7ffffffe
    return (seed - 1) / 0x7ffffffe
  }
}

const workColumns = (tiles: typeof workTiles, count: number) => {
  const perColumn = Math.min(Math.max(6, Math.ceil(tiles.length / count)), tiles.length)
  return Array.from({ length: count }, (_, column) => {
    const random = seededRandom(0x9e3779b1 * column + 40503)
    const pool = [...tiles]
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1))
      ;[pool[i], pool[j]] = [pool[j], pool[i]]
    }
    return pool.slice(0, perColumn)
  })
}

export function WorkPage() {
  const lang = useSiteLang()
  const t = siteCopy[lang].work
  const tiles = lang === 'en' ? enWorkTiles : workTiles
  const canvasRef = useRef<HTMLDivElement>(null)
  const trackRefs = useRef<Array<HTMLDivElement | null>>([])
  const groupRefs = useRef<Array<HTMLDivElement | null>>([])
  const [columnCount, setColumnCount] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches ? 4 : 2,
  )

  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)')
    const update = () => setColumnCount(media.matches ? 4 : 2)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  const columns = useMemo(() => workColumns(tiles, columnCount), [tiles, columnCount])

  const titles = useMemo(() => {
    const map: Record<string, string> = {}
    for (const tile of tiles) {
      const slug = tile.href.split('/').pop() ?? ''
      const detail = (lang === 'en' ? enCaseDetails : caseDetails).find((item) => item.slug === slug)
      if (detail) map[slug] = detail.title
    }
    return map
  }, [tiles, lang])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const tracks = trackRefs.current.slice(0, columns.length)
    const groups = groupRefs.current.slice(0, columns.length)
    if (tracks.some((track) => !track) || groups.some((group) => !group)) return

    const speeds = WORK_SPEEDS.slice(0, columns.length)
    let heights: number[] = []
    let positions: number[] = []
    const gap = () => (window.innerWidth < 768 ? 8 : 16)

    const measure = () => {
      heights = groups.map((group) => (group ? group.offsetHeight + gap() : 0))
      positions = heights.map((height, column) => -height * WORK_OFFSETS[column % WORK_OFFSETS.length])
      tracks.forEach((track, column) => {
        track?.style.setProperty('transform', `translate3d(0, ${positions[column]}px, 0)`)
      })
    }
    measure()

    let velocity = 0
    let frame = 0
    const tick = () => {
      if (Math.abs(velocity) < 0.08) {
        velocity = 0
        frame = 0
        return
      }
      positions = positions.map((position, column) => {
        const height = heights[column]
        let next = position - velocity * speeds[column]
        if (next <= -height) next += height
        if (next > 0) next -= height
        tracks[column]?.style.setProperty('transform', `translate3d(0, ${next}px, 0)`)
        return next
      })
      velocity *= 0.94
      frame = requestAnimationFrame(tick)
    }
    const kick = () => { if (!frame) frame = requestAnimationFrame(tick) }

    // Wheel adds momentum, each column advances by its own speed factor.
    const onWheel = (event: WheelEvent) => {
      velocity += event.deltaY * 0.04
      kick()
    }
    let lastY = 0
    const onTouchStart = (event: TouchEvent) => { lastY = event.touches[0]?.clientY ?? 0 }
    const onTouchMove = (event: TouchEvent) => {
      const y = event.touches[0]?.clientY ?? lastY
      velocity += (lastY - y) * 0.25
      lastY = y
      kick()
      event.preventDefault()
    }

    canvas.addEventListener('wheel', onWheel, { passive: true })
    canvas.addEventListener('touchstart', onTouchStart, { passive: true })
    canvas.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('resize', measure)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      canvas.removeEventListener('wheel', onWheel)
      canvas.removeEventListener('touchstart', onTouchStart)
      canvas.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('resize', measure)
    }
  }, [columns])

  return (
    <main className="page page-work">
      <div className="work-canvas" ref={canvasRef} aria-label={t.explore}>
        {columns.map((items, column) => (
          <div className="work-column" key={`column-${column}`}>
            <div className="work-column__track" ref={(node) => { trackRefs.current[column] = node }}>
              {[0, 1].map((copy) => (
                <div
                  className="work-column__group"
                  key={`copy-${copy}`}
                  aria-hidden={copy === 1 ? true : undefined}
                  ref={copy === 0 ? (node) => { groupRefs.current[column] = node } : undefined}
                >
                  {items.map((tile, index) => {
                    const slug = tile.href.split('/').pop() ?? ''
                    const title = titles[slug] ?? slug
                    return (
                      <a
                        className="work-tile"
                        href={tile.href}
                        key={`${copy}-${tile.href}-${index}`}
                        tabIndex={copy === 1 ? -1 : undefined}
                        aria-label={`${title} — ${t.view}`}
                        style={{ animationDelay: `${(column * 3 + index) * 55}ms` }}
                      >
                        <img src={tile.image} alt={`${title}: case cover`} loading={index < 3 ? 'eager' : 'lazy'} />
                        <div className="work-tile__footer">
                          <span className="small-title-h1">{title}</span>
                          <span className="card-arrow"><ArrowIcon /></span>
                        </div>
                      </a>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        ))}
        <div className="work-hint" aria-hidden="true">{t.hint}</div>
      </div>
    </main>
  )
}

/* ------------------------------------------------------------------
   Updates + article
------------------------------------------------------------------- */

export function UpdatesPage() {
  const lang = useSiteLang()
  const t = siteCopy[lang].updates
  const entries = lang === 'en' ? enUpdates : updateEntries
  const filters = lang === 'en' ? ['All', 'News', 'Inspiration', 'Interview'] : ['Alle', 'News', 'Inspiratie', 'Interview']
  const [filter, setFilter] = useState(filters[0])
  useEffect(() => setFilter(filters[0]), [lang])
  const visible = useMemo(
    () => (filter === filters[0] ? entries : entries.filter((update) => update.category === filter)),
    [entries, filter, filters],
  )

  return (
    <main className="page page-updates">
      <section className="updates-hero">
        <Pattern />
        <h1 className="updates-hero__title">Updates</h1>
      </section>

      <div className="updates-sheet">
        <div className="updates-layout">
          <aside className="updates-filters" aria-label={t.filter}>
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                className={`filter-chip small-title-h6 ${filter === item ? 'is-active' : ''}`}
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
              >
                {item}
              </button>
            ))}
          </aside>

          <div className="updates-grid">
            {visible.map((update) => (
              <a className="update-card" href={localePath(`/updates/${update.slug}`, lang)} key={update.slug}>
                <div className="update-card__image">
                  <img src={update.image} alt="" loading="lazy" />
                  <span className="update-card__category small-title-h6">{update.category}</span>
                </div>
                <h2 className="update-card__title small-title-h1">{update.title}</h2>
                <p className="update-card__meta body-s muted">
                  {update.minutes} {t.read} <span>•</span> {update.date}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

export function ArticlePage({ slug }: { slug: string }) {
  const lang = useSiteLang()
  const t = siteCopy[lang].article
  const article = (lang === 'en' ? enUpdates : updateEntries).find((item) => item.slug === slug)
  if (!article) return <NotFoundPage />
  const heads = article.blocks.filter((block) => block.h)
  const shareUrl = typeof window === 'undefined' ? '' : window.location.href
  const shareTitle = article.title

  return (
    <main className="page page-article">
      <article className="article">
        <div className="article__top">
          <a className="article__back body-s" href={localePath('/updates', lang)}>← {t.back}</a>
          <div className="article__meta">
            <span className="tag small-title-h6">{article.category}</span>
            <span className="body-s muted">{article.minutes} {siteCopy[lang].updates.read}</span>
            <span className="body-s muted">{article.date}</span>
          </div>
          <h1 className="article__title">{article.title}</h1>
          <div className="article__byline">
            {article.authorImage && <img src={article.authorImage} alt="" />}
            <span className="body-s">{t.by} {article.author}</span>
            <span className="article__share">
              <a className="body-s" href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noopener noreferrer">Facebook</a>
              <a className="body-s" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="body-s" href={`https://wa.me/?text=${encodeURIComponent(`${shareTitle} ${shareUrl}`)}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </span>
          </div>
        </div>

        <div className="article__layout">
          <aside className="article__toc">
            <p className="eyebrow">{t.toc}</p>
            {heads.map((block) => (
              <a className="body-s" href={`#${block.h.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`} key={block.h}>{block.h}</a>
            ))}
          </aside>
          <div className="article__content">
            {article.blocks.map((block, index) => (
              <section className="article__block" key={index} id={block.h ? block.h.replace(/[^a-z0-9]+/gi, '-').toLowerCase() : undefined}>
                {block.h && <h2>{block.h}</h2>}
                {block.ps.map((paragraph, i) => (
                  <p className={index === 0 && i === 0 ? 'article__lead' : 'body-m'} key={i}>{paragraph}</p>
                ))}
                {block.li.length > 0 && (
                  <ul className="article__list">
                    {block.li.map((item, i) => <li className="body-m" key={i}>{item}</li>)}
                  </ul>
                )}
                {block.imgLocal && (
                  <figure className="article__figure">
                    <img src={block.imgLocal} alt={block.imgAlt} loading="lazy" />
                    {block.imgAlt && <figcaption className="body-s">{block.imgAlt}</figcaption>}
                  </figure>
                )}
              </section>
            ))}
            <div className="article__cta">
              <p className="small-title-h1">{t.cta}</p>
              <a href={localePath('/contact', lang)} className="pill-link">
                <span className="small-title-h2">{t.ctaLink}</span>
                <Arrow />
              </a>
            </div>
          </div>
        </div>
      </article>
    </main>
  )
}

/* ------------------------------------------------------------------
   Contact
------------------------------------------------------------------- */

export function ContactPage() {
  const lang = useSiteLang()
  const t = siteCopy[lang].contact
  const [sent, setSent] = useState(false)

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSent(true)
  }

  return (
    <main className="page page-contact">
      <section className="contact-hero">
        <div className="contact-hero__top">
          <h1 className="page-display contact-hero__title">Let&rsquo;s talk</h1>
          <div className="contact-details">
            <div><span className="body-m muted">{t.call}</span><a className="body-m" href="tel:+31337981177">+31 33 798 11 77</a></div>
            <div><span className="body-m muted">{t.mail}</span><a className="body-m" href="mailto:info@mandelo.nl">info@mandelo.nl</a></div>
            <div><span className="body-m muted">{t.address}</span><a className="body-m" href="https://www.google.com/maps/search/?api=1&query=Nijverheidsweg-Noord+66B+Amersfoort" target="_blank" rel="noopener noreferrer">Nijverheidsweg-Noord 66B</a></div>
          </div>
        </div>
        <div className="contact-hero__image">
          <img src="/images/pages/contact-team.jpg" alt="Two colleagues in conversation in the Mandelo office kitchen" />
        </div>
      </section>

      <section className="contact-body">
        <div className="contact-form-wrap">
          <p className="eyebrow reveal">{t.eyebrow}</p>
          <h2 className="reveal">{t.title}</h2>
          {sent ? (
            <div className="contact-success" role="status">
              <p className="small-title-h1">{t.thanks}</p>
              <p className="body-m">{t.thanksBody}</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={onSubmit}>
              <div className="contact-form__row">
                <label className="field">
                  <span className="small-title-h5">{t.name}</span>
                  <input type="text" name="name" autoComplete="name" required placeholder={t.namePh} />
                </label>
                <label className="field">
                  <span className="small-title-h5">{t.email}</span>
                  <input type="email" name="email" autoComplete="email" required placeholder={t.emailPh} />
                </label>
              </div>
              <div className="contact-form__row">
                <label className="field">
                  <span className="small-title-h5">{t.phone}</span>
                  <input type="tel" name="phone" autoComplete="tel" placeholder={t.phonePh} />
                </label>
                <label className="field">
                  <span className="small-title-h5">{t.company}</span>
                  <input type="text" name="company" autoComplete="organization" placeholder={t.companyPh} />
                </label>
              </div>
              <label className="field">
                <span className="small-title-h5">{t.help}</span>
                <select name="subject" defaultValue="">
                  <option value="" disabled>{t.choose}</option>
                  {t.options.map((option) => <option key={option}>{option}</option>)}
                </select>
              </label>
              <label className="field">
                <span className="small-title-h5">{t.message}</span>
                <textarea name="message" rows={5} required placeholder={t.messagePh} />
              </label>
              <button className="pill-link pill-link--button" type="submit">
                <span className="small-title-h2">{t.send}</span>
                <Arrow />
              </button>
            </form>
          )}
        </div>
        <aside className="contact-aside">
          <div className="contact-card">
            <p className="small-title-h5">{t.lab}</p>
            <p className="body-m">Nijverheidsweg-Noord 66B<br />3812 PM Amersfoort</p>
            <a className="text-link body-s" href="https://www.google.com/maps/search/?api=1&query=Nijverheidsweg-Noord+66B+Amersfoort" target="_blank" rel="noopener noreferrer">
              {t.openMaps} <ExternalArrow size={9} />
            </a>
          </div>
          <div className="contact-card contact-card--dark">
            <p className="small-title-h5">{t.newBusiness}</p>
            <p className="body-m">{t.newBusinessBody}</p>
            <a className="text-link body-s" href="mailto:info@mandelo.nl">
              info@mandelo.nl <ExternalArrow size={9} />
            </a>
          </div>
        </aside>
      </section>
    </main>
  )
}

/* ------------------------------------------------------------------
   Legal
------------------------------------------------------------------- */

type LegalBlock = { type: 'heading' | 'paragraph'; text: string } | { type: 'list'; items: string[] }

export function LegalPage({ slug }: { slug: string }) {
  const lang = useSiteLang()
  const en = enLegal[slug as keyof typeof enLegal]
  const items = lang === 'en' ? en?.blocks : legalContent[slug]
  const blocks = useMemo(() => {
    if (!items) return []
    const output: LegalBlock[] = []
    let list: string[] = []
    const flush = () => {
      if (list.length) {
        output.push({ type: 'list', items: list })
        list = []
      }
    }
    items.forEach((item) => {
      if (item.tag === 'li') {
        list.push(item.text)
        return
      }
      flush()
      if (item.tag === 'h2' || item.tag === 'h3') output.push({ type: 'heading', text: item.text })
      else if (item.tag !== 'h1') output.push({ type: 'paragraph', text: item.text })
    })
    flush()
    return output
  }, [items])

  if (!items) return <NotFoundPage />
  const title = lang === 'en'
    ? en?.title ?? siteCopy[lang].legalFallback
    : items.find((item) => item.tag === 'h1')?.text ?? siteCopy[lang].legalFallback

  return (
    <main className="page page-legal">
      <section className="legal-hero">
        <h1 className="page-display legal-hero__title">{title}</h1>
      </section>
      <div className="legal-body">
        {blocks.map((block, index) => {
          if (block.type === 'heading') return <h2 className="legal-heading" key={index}>{block.text}</h2>
          if (block.type === 'list') {
            return (
              <ul className="legal-list" key={index}>
                {block.items.map((item, i) => <li className="body-m" key={i}>{item}</li>)}
              </ul>
            )
          }
          return <p className="legal-paragraph body-m" key={index}>{block.text}</p>
        })}
      </div>
    </main>
  )
}

/* ------------------------------------------------------------------
   Case
------------------------------------------------------------------- */

export function CasePage({ slug }: { slug: string }) {
  const lang = useSiteLang()
  const t = siteCopy[lang].case
  const cases = lang === 'en' ? enCaseDetails : caseDetails
  const study = cases.find((item) => item.slug === slug)
  if (!study) return <NotFoundPage />
  const next = cases[(cases.findIndex((item) => item.slug === slug) + 1) % cases.length]

  return (
    <main className="page page-case page-case--story">
      <article className="case case-story">
        <aside className="case-story__rail">
          <div className="case-story__identity">
            <h1 className="case-story__title">{study.title}</h1>
            {study.subtitle && <p className="case-story__sub">{study.subtitle}</p>}
          </div>

          <nav className="case-story__nav" aria-label={study.title}>
            <a href="#case-intro">
              <span>{t.intro}</span>
              <span className="case-story__plus" aria-hidden="true">+</span>
            </a>
            {study.sections.map((section, index) => (
              <a href={`#case-section-${index}`} key={section.label}>
                <span>{section.label}</span>
                <span className="case-story__plus" aria-hidden="true">+</span>
              </a>
            ))}
            <a href="#case-team">
              <span>{t.team}</span>
              <span className="case-story__plus" aria-hidden="true">+</span>
            </a>
          </nav>

          <a className="case-story__back" href={localePath('/werk', lang)}>
            <span className="case-story__back-icon"><ArrowIcon /></span>
            <span>{t.overview}</span>
          </a>
        </aside>

        <div className="case-story__main">
          <div className="case-story__mosaic">
            {study.gallery.slice(0, 3).map((image, index) => (
              <figure className="case-story__mosaic-item" key={`${image}-${index}`}>
                <img
                  src={image}
                  alt={`${study.title}: beeld ${index + 1}`}
                  loading={index === 0 ? 'eager' : 'lazy'}
                />
              </figure>
            ))}
          </div>

          <section className="case-intro" id="case-intro">
            <p className="eyebrow">{t.intro}</p>
            <div>
              {study.intro.map((paragraph, index) => (
                <p className={index === 0 ? 'case-lead' : 'body-m'} key={index}>{paragraph}</p>
              ))}
            </div>
          </section>

          {study.sections.map((section, index) => (
            <section className="case-section" id={`case-section-${index}`} key={section.label}>
              <div className="case-section__number small-title-h5">0{index + 1}</div>
              <h2>{section.label}</h2>
              <div className="case-section__body">
                {section.paragraphs.map((paragraph, i) => <p className="body-m" key={i}>{paragraph}</p>)}
              </div>
            </section>
          ))}

          <section className="case-team" id="case-team">
            <p className="eyebrow">{t.team}</p>
            <div className="case-team__list">
              {study.team.map((person) => (
                <div className="case-team__member" key={person.name}>
                  <img src={person.image} alt={`Portret van ${person.name}, Mandelo`} loading="lazy" />
                  <span className="body-s">{person.name.split(' ')[0]}</span>
                </div>
              ))}
            </div>
            <a href={localePath('/contact', lang)} className="text-link body-s">{t.teamCta} <ExternalArrow size={9} /></a>
          </section>

          <a className="next-case" href={localePath(`/werk/${next.slug}`, lang)}>
            <span className="body-s muted">{t.next}</span>
            <span className="next-case__title small-title-h1">{next.title}</span>
            <span className="next-case__image"><img src={next.gallery[0]} alt="" loading="lazy" /></span>
            <span className="next-case__arrow"><ArrowIcon /></span>
          </a>
        </div>
      </article>
    </main>
  )
}

/* ------------------------------------------------------------------
   404
------------------------------------------------------------------- */

export function NotFoundPage() {
  const lang = useSiteLang()
  const t = siteCopy[lang].notFound
  return (
    <main className="page page-notfound">
      <div className="notfound">
        <p className="eyebrow">404</p>
        <h1 className="page-display">{t.title}</h1>
        <p className="body-m">{t.body}</p>
        <div className="notfound__links">
          <a className="pill-link" href={localePath('/', lang)}><span className="small-title-h2">{t.home}</span><Arrow /></a>
          <a className="text-link body-s" href={localePath('/werk', lang)}>{t.work} <ExternalArrow size={9} /></a>
        </div>
      </div>
    </main>
  )
}

export const pageComponents: Record<string, () => ReactNode> = {
  '/diensten': ServicesPage,
  '/over-ons': AboutPage,
  '/werk': WorkPage,
  '/updates': UpdatesPage,
  '/contact': ContactPage,
}
