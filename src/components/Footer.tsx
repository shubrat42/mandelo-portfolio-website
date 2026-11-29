import { copy, type Lang } from '../content'
import { ExternalArrow, Logo } from './Icons'

const badges = [
  { src: '/images/5694ffc97729a0f6cba0c90f7e61edb9.svg', alt: 'Leadinfo', href: 'https://www.leadinfo.com/nl/', wide: true },
  { src: '/images/d0e8b827772bdaf9b86bae3f6cae7ef9.svg', alt: 'Sortlist', href: 'https://www.sortlist.com/nl', wide: true },
  { src: '/images/0e7984f801aac94e7ff7f7ba17a03f35.svg', alt: 'LeadBot', href: 'https://www.leadbot.nl/', wide: true },
  {
    src: '/images/70e856ea89170ff8ec92d150dadc2f32.svg',
    alt: 'FONK150 Best Agencies 2025',
    href: 'https://fonkmagazine.com/artikelen/bureaus/de-fonk150-best-agencies-2025-staat-live-74573.html',
    wide: false,
  },
]

export default function Footer({ lang, onNavigate }: { lang: Lang; onNavigate: (href: string) => void }) {
  const t = copy[lang].footer

  return (
    <footer className="footer">
      <div className="container footer__cta reveal" id="contact">
        <div className="cta-person">
          <img src="/images/cta-portrait.png" alt={lang === 'nl' ? 'Portret van Theo van de Kamp, Mandelo' : 'Portrait of Theo van de Kamp, Mandelo'} loading="lazy" />
        </div>
        <div className="cta-panel">
          <h2 className="title-h3">
            {t.ctaA} <span>{t.ctaB}</span>
          </h2>
          <div className="cta-links">
            <a href="/contact" className="cta-link">
              <span className="small-title-h2">{t.ctaLink}</span>
            </a>
            <a href={`mailto:${t.email}`} className="cta-link">
              <span className="small-title-h2">{t.email}</span>
            </a>
            <a href="tel:+31337981177" className="cta-link">
              <span className="small-title-h2">{t.phone}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="container footer__links">
        <div className="footer__grid">
          <div className="footer__brand">
            <a href="/" onClick={(e) => { e.preventDefault(); onNavigate('/') }} aria-label="Mandelo home">
              <Logo />
            </a>
            <p className="body-s">{t.tagline}</p>
          </div>

          <div className="footer__nav">
            <p className="small-title-h5">{t.linksTitle}</p>
            <div className="footer__nav-cols">
              <ul>
                {t.links.slice(0, 3).map((link) => (
                  <li key={link.label}>
                    <a
                      className="small-title-h3"
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      onClick={(event) => {
                        if (link.href.startsWith('http')) return
                        event.preventDefault()
                        onNavigate(link.href)
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
              <ul>
                {t.links.slice(3).map((link) => (
                  <li key={link.label}>
                    <a
                      className="small-title-h3"
                      href={link.href}
                      target={link.href.startsWith('http') ? '_blank' : undefined}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      onClick={(event) => {
                        if (link.href.startsWith('http')) return
                        event.preventDefault()
                        onNavigate(link.href)
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="footer__socials">
            {t.socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="social-link">
                <span className="social-link__bg" />
                <span className="social-link__text small-title-h5">{social.label}</span>
                <span className="social-link__icon">
                  <ExternalArrow />
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <div className="footer__bottom-left">
            <a
              className="map-card"
              href="https://www.google.com/maps/search/?api=1&query=Nijverheidsweg-Noord+66B+Amersfoort"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="map-card__media">
                <img src="/images/map-card.jpg" alt="Mandelo kantoor in Amersfoort" loading="lazy" />
                <span className="map-card__time body-s">00:07</span>
              </div>
              <div className="map-card__text">
                <p className="body-s strong">{t.mapTitle}</p>
                <p className="body-s muted">{t.mapCity}</p>
              </div>
            </a>

            <div className="footer__legal">
              <span className="body-s muted">{t.copyright}</span>
              {t.legal.map((item) => (
                <a key={item.label} href={item.href} className="body-s muted">
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div className="footer__badges">
            {badges.map((badge) => (
              <a key={badge.alt} href={badge.href} target="_blank" rel="noopener noreferrer" className={`badge ${badge.wide ? '' : 'badge--seal'}`} aria-label={badge.alt}>
                <img src={badge.src} alt={badge.alt} loading="lazy" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
