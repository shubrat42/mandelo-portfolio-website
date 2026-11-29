import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import './pages/pages.css'
import Nav from './components/Nav'
import Preloader from './components/Preloader'
import PageTransition, { type PageTransitionHandle } from './components/PageTransition'
import Hero from './components/Hero'
import Intro from './components/Intro'
import SelectedWork from './components/SelectedWork'
import Methodology from './components/Methodology'
import Technology from './components/Technology'
import Clients from './components/Clients'
import Footer from './components/Footer'
import { useRevealObserver } from './hooks'
import type { Lang } from './content'
import { AboutPage, ArticlePage, CasePage, ContactPage, LegalPage, NotFoundPage, ServiceDetailPage, ServicesPage, UpdatesPage, WorkPage } from './pages/SecondaryPages'
import { caseDetailBySlug, serviceBySlug, updateBySlug } from './pages/ogContent'

const caseMetaTitles: Record<string, string> = {
  'body-clinic': 'The Body Clinic: branding en website | Mandelo',
  reco: 'RECO Autoschadegroep: één merk voor twintig vestigingen',
  'fish-tales': 'Fish Tales: een digitaal platform vol verhalen | Mandelo',
  aerodynamics: 'Aerodynamics: nieuwe identiteit voor private jets | Mandelo',
  companial: 'Companial: rebranding en website na een fusie | Mandelo',
}
import { enCaseBySlug, enServiceBySlug, enUpdateBySlug } from './pages/ogContentEn'
import { SiteLangContext, localePath, switchLocalePath } from './pages/i18n'

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')
const withBase = (path: string) =>
  path.startsWith('/') && BASE && path !== BASE && !path.startsWith(`${BASE}/`) ? BASE + path : path
const stripBase = (pathname: string) =>
  BASE && (pathname === BASE || pathname.startsWith(`${BASE}/`)) ? pathname.slice(BASE.length) || '/' : pathname

const getPath = () => {
  const path = stripBase(window.location.pathname).replace(/\/+$/, '')
  return path || '/'
}

const legalSlugs = new Set(['/algemene-voorwaarden', '/privacy-statement', '/cookiebeleid', '/general-conditions', '/privacy-policy', '/cookie-policy'])
const isEnRoute = (path: string) => path === '/en' || path.startsWith('/en/')
const legalSlugFor = (path: string) => (path.startsWith('/en/') ? path.replace('/en/', '') : path.slice(1))
const isLegalRoute = (path: string) => legalSlugs.has(`/${legalSlugFor(path)}`)

export default function App() {
  const [lang, setLang] = useState<Lang>(() => (isEnRoute(getPath()) ? 'en' : 'nl'))
  const [menuOpen, setMenuOpen] = useState(false)
  const [loading, setLoading] = useState(true)
  const [transitioning, setTransitioning] = useState(false)
  const [route, setRoute] = useState(getPath)
  const lenisRef = useRef<Lenis | null>(null)
  const transitionRef = useRef<PageTransitionHandle>(null)
  const preloaderDone = useCallback(() => setLoading(false), [])

  useRevealObserver(route)

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.4,
    })
    lenisRef.current = lenis
    let raf = 0
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const pagePath = isEnRoute(route) ? switchLocalePath(route, 'nl') : route
    const caseSlug = pagePath.match(/^\/werk\/([^/]+)$/)?.[1]
    const articleSlug = route.match(/^\/(?:updates|en\/updates)\/([^/]+)$/)?.[1]
    const serviceSlug = route.match(/^\/(?:diensten|en\/services)\/([^/]+)$/)?.[1]
    const namesNl: Record<string, string> = {
      '/': 'Digital branding agency in Amersfoort',
      '/diensten': 'Diensten',
      '/werk': 'Werk',
      '/over-ons': 'Over ons',
      '/updates': 'Updates',
      '/contact': 'Contact',
      '/algemene-voorwaarden': 'Algemene voorwaarden',
      '/privacy-statement': 'Privacy statement',
      '/cookiebeleid': 'Cookiebeleid',
    }
    const namesEn: Record<string, string> = {
      '/': 'Digital branding agency in Amersfoort',
      '/diensten': 'Services',
      '/werk': 'Work',
      '/over-ons': 'About us',
      '/updates': 'Updates',
      '/contact': 'Contact',
      '/algemene-voorwaarden': 'General conditions',
      '/privacy-statement': 'Privacy policy',
      '/cookiebeleid': 'Cookie policy',
    }
    const names = lang === 'en' ? namesEn : namesNl
    const knownBase = isEnRoute(route)
      ? ['/en', '/en/services', '/en/about-us', '/en/work', '/en/updates', '/en/contact'].includes(route) || isLegalRoute(route)
      : route in namesNl
    const notFound = lang === 'en' ? 'Page not found' : 'Pagina niet gevonden'
    const caseTitle = caseSlug ? (lang === 'en' ? enCaseBySlug(caseSlug) : caseDetailBySlug(caseSlug))?.title : undefined
    const caseMetaTitle = lang === 'nl' && caseSlug ? caseMetaTitles[caseSlug] : undefined
    const articleTitle = articleSlug ? (lang === 'en' ? enUpdateBySlug(articleSlug) : updateBySlug(articleSlug))?.title : undefined
    const serviceTitle = serviceSlug ? (lang === 'en' ? enServiceBySlug(serviceSlug) : serviceBySlug(serviceSlug))?.title : undefined
    const title = caseTitle ?? articleTitle ?? serviceTitle ?? (knownBase ? names[pagePath] ?? notFound : notFound)
    document.documentElement.lang = lang
    document.title = caseMetaTitle ?? `Mandelo | ${title}`
  }, [lang, route])

  useEffect(() => {
    window.scrollTo(0, 0)
    lenisRef.current?.resize()
    setLang(isEnRoute(route) ? 'en' : 'nl')
  }, [route])

  useEffect(() => {
    const onPopState = () => {
      setMenuOpen(false)
      setRoute(getPath())
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (loading || transitioning) {
      lenis.stop()
    } else {
      lenis.start()
    }
  }, [loading, transitioning])

  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (menuOpen) {
      lenis.stop()
      document.documentElement.classList.add('menu-open')
    } else {
      if (!loading && !transitioning) lenis.start()
      document.documentElement.classList.remove('menu-open')
    }
  }, [menuOpen, loading, transitioning])

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  const navigate = useCallback((href: string, options?: { raw?: boolean }) => {
    if (/^(https?:|mailto:|tel:)/.test(href)) {
      window.location.href = href
      return
    }

    const isHash = href.startsWith('#')
    if (!options?.raw && !isHash) href = localePath(href, lang)
    setMenuOpen(false)
    setTransitioning(true)

    window.setTimeout(() => {
      const controller = transitionRef.current
      if (!controller) {
        setTransitioning(false)
        if (isHash) {
          const target = href === '#top' ? 0 : document.querySelector(href)
          if (target) lenisRef.current?.scrollTo(target as HTMLElement | number, { offset: -40, duration: 1.25 })
        } else {
          if (href !== route) {
            history.pushState({}, '', withBase(href))
            setRoute(href)
          }
          window.scrollTo(0, 0)
        }
        return
      }

      controller.play({
        onCovered: () => {
          if (isHash) {
            const target = href === '#top' ? 0 : document.querySelector(href)
            if (target === 0) {
              lenisRef.current?.scrollTo(0, { immediate: true, force: true })
              window.scrollTo(0, 0)
            } else if (target) {
              lenisRef.current?.scrollTo(target as HTMLElement, { offset: -40, immediate: true, force: true })
            }
            return
          }

          if (href !== route) {
            history.pushState({}, '', withBase(href))
            setRoute(href)
          }
          window.scrollTo(0, 0)
          lenisRef.current?.scrollTo(0, { immediate: true, force: true })
          lenisRef.current?.resize()
        },
        onDone: () => setTransitioning(false),
      })
    }, menuOpen ? 380 : 0)
  }, [menuOpen, route, lang])

  const handleLang = useCallback((next: Lang) => {
    const target = switchLocalePath(route, next)
    if (target !== route) navigate(target, { raw: true })
    else setLang(next)
  }, [navigate, route])

  useEffect(() => {
    if (!BASE) return
    const prefix = (value: string) =>
      value.startsWith('/') && value !== BASE && !value.startsWith(`${BASE}/`) ? BASE + value : value
    const fix = () => {
      document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]').forEach((anchor) => {
        const href = anchor.getAttribute('href')
        if (!href) return
        const next = prefix(href)
        if (next !== href) anchor.setAttribute('href', next)
      })
    }
    fix()
    const observer = new MutationObserver(fix)
    observer.observe(document.body, { childList: true, subtree: true })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const element = event.target as Element | null
      const anchor = element?.closest('a[href]') as HTMLAnchorElement | null
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return
      const raw = anchor.getAttribute('href')
      if (!raw) return
      const href = stripBase(raw)
      if (href === '#' || /^(https?:|mailto:|tel:)/.test(href)) return
      if (href.startsWith('#')) return
      if (!href.startsWith('/')) return
      event.preventDefault()
      navigate(href)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [navigate])

  return (
    <SiteLangContext.Provider value={lang}>
    <div className={`site ${loading ? 'is-loading' : ''} ${transitioning ? 'is-transitioning' : ''}`}>
      {loading && <Preloader onComplete={preloaderDone} />}
      <PageTransition ref={transitionRef} />
      <Nav
        lang={lang}
        open={menuOpen}
        onOpen={() => setMenuOpen(true)}
        onClose={closeMenu}
        onLang={handleLang}
        onNavigate={navigate}
      />
      {route === '/' || route === '/en' ? (
        <>
          <main>
            <Hero lang={lang} />
            <Intro lang={lang} />
            <SelectedWork lang={lang} />
            <Methodology lang={lang} />
            <Technology lang={lang} />
            <Clients lang={lang} />
          </main>
          <div className="footer-reveal">
            <Footer lang={lang} onNavigate={navigate} />
          </div>
        </>
      ) : (
        <>
          {route === '/diensten' || route === '/en/services' ? (
            <ServicesPage />
          ) : route.match(/^\/(?:diensten|en\/services)\/([^/]+)$/) ? (
            <ServiceDetailPage slug={route.match(/^\/(?:diensten|en\/services)\/([^/]+)$/)![1]} />
          ) : route === '/over-ons' || route === '/en/about-us' ? (
            <AboutPage />
          ) : route === '/werk' || route === '/en/work' ? (
            <WorkPage />
          ) : route === '/updates' || route === '/en/updates' ? (
            <UpdatesPage />
          ) : route === '/contact' || route === '/en/contact' ? (
            <ContactPage />
          ) : isLegalRoute(route) ? (
            <LegalPage slug={legalSlugFor(route)} />
          ) : route.match(/^\/(?:werk|en\/work)\/([^/]+)$/) ? (
            <CasePage slug={route.match(/^\/(?:werk|en\/work)\/([^/]+)$/)![1]} />
          ) : route.match(/^\/(?:updates|en\/updates)\/([^/]+)$/) ? (
            <ArticlePage slug={route.match(/^\/(?:updates|en\/updates)\/([^/]+)$/)![1]} />
          ) : (
            <NotFoundPage />
          )}
          {route !== '/werk' && route !== '/en/work' && (
            <div className="footer-reveal">
              <Footer lang={lang} onNavigate={navigate} />
            </div>
          )}
        </>
      )}
    </div>
    </SiteLangContext.Provider>
  )
}
