import { useEffect } from 'react'
import type { Lang } from '../content'
import { copy } from '../content'
import { ExternalArrow, Logo, MenuDots } from './Icons'

type NavProps = {
  lang: Lang
  open: boolean
  onOpen: () => void
  onClose: () => void
  onLang: (lang: Lang) => void
  onNavigate: (href: string) => void
}

export default function Nav({ lang, open, onOpen, onClose, onLang, onNavigate }: NavProps) {
  const t = copy[lang].menu

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  const navClick = (href: string) => (event: React.MouseEvent) => {
    if (href.startsWith('http')) return
    event.preventDefault()
    onNavigate(href)
  }
  const external = (href: string) => href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {}

  return (
    <>
      <button
        type="button"
        className={`menu-backdrop ${open ? 'is-open' : ''}`}
        aria-label={t.close}
        tabIndex={open ? 0 : -1}
        onClick={onClose}
      />
      <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Main navigation">
        <div className="nav__collapsed" aria-hidden={open}>
          <div className="nav__mark-wrap">
            <a href="/" className="nav__brand" onClick={navClick('/')} aria-label="Mandelo home">
              <Logo variant="mark" />
            </a>
          </div>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={open ? onClose : onOpen}
          >
            <span className="small-title-h5">{t.menu}</span>
            <MenuDots />
          </button>
        </div>

        <div className="nav__expanded" id="site-menu" aria-hidden={!open}>
          <div className="nav__header">
            <a href="/" className="nav__wordmark" onClick={navClick('/')} aria-label="Mandelo home">
              <Logo />
            </a>
            <div className="nav__lang" role="group" aria-label="Language">
              <button
                type="button"
                className={`nav__lang-btn small-title-h5 ${lang === 'nl' ? 'is-active' : ''}`}
                onClick={() => onLang('nl')}
                aria-pressed={lang === 'nl'}
              >
                NL
              </button>
              <button
                type="button"
                className={`nav__lang-btn small-title-h5 ${lang === 'en' ? 'is-active' : ''}`}
                onClick={() => onLang('en')}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
            </div>
            <button type="button" className="menu-btn nav__close" onClick={onClose}>
              <span className="small-title-h5">{t.close}</span>
              <MenuDots />
            </button>
          </div>

          <div className="nav__panel">
            <ul className="nav__main-list">
              {t.main.map((item, index) => (
                <li key={item.label} style={{ '--menu-i': index } as React.CSSProperties}>
                  <a href={item.href} className="nav__main-link" onClick={navClick(item.href)} {...external(item.href)}>
                    <span className="nav__main-image">
                      <img src={item.image} alt="" loading="lazy" />
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <ul className="nav__secondary-list">
              {t.secondary.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="small-title-h3" onClick={navClick(item.href)} {...external(item.href)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="nav__socials">
              {t.socials.map((item) => (
                <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className="nav__social">
                  <span className="small-title-h6">{item.label}</span>
                  <ExternalArrow />
                </a>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}
