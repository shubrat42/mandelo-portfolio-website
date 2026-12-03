import { createContext, useContext } from 'react'
import type { Lang } from '../content'

export const SiteLangContext = createContext<Lang>('nl')
export const useSiteLang = () => useContext(SiteLangContext)

const servicePairs = [
  'merkstrategie', 'positionering', 'merkarchitectuur', 'missie-en-visie', 'merkwaarden', 'doelgroepen-en-klantreis',
  'merkconcept', 'visuele-identiteit', 'beeldtaal', 'designsysteem', 'brand-guidelines', 'templates',
  'structuur-en-ux', 'ui-design', 'websiteontwikkeling', 'multisite', 'e-commerce', 'contentmigratie', 'integraties',
  'digitale-platformen', 'design', 'development', 'pr-en-social-media', 'seo-en-geo', 'content-automatisering',
  'data-en-rapportage', 'hosting-en-beheer',
]

const enServiceSlugs = [
  'brand-strategy', 'positioning', 'brand-architecture', 'mission-and-vision', 'brand-values', 'audiences-and-customer-journey',
  'brand-concept', 'visual-identity', 'imagery', 'design-system', 'brand-guidelines', 'templates',
  'structure-and-ux', 'ui-design', 'website-development', 'multisite', 'e-commerce', 'content-migration', 'integrations',
  'digital-platforms', 'design', 'development', 'pr-and-social-media', 'seo-and-geo', 'content-automation',
  'data-and-reporting', 'hosting-and-maintenance',
]

const articlePairs: [string, string][] = [
  ['een-website-is-nooit-af', 'a-website-is-never-finished-ours-isnt-either'],
  ['zoom-in-zoom-out-connect-mandelo-methodology', 'zoom-in-zoom-out-connect-the-mandelo-methodology'],
  ['hoe-wij-veranderden-in-een-digital-branding-bureau', 'how-we-transformed-into-a-branding-agency'],
  ['peter-vermaas-front-end-developer', 'front-end-developer-peter-vermaas-a-brand-led-approach-makes-my-work-more-refined'],
  ['merkonderzoek-van-vaag-vermoeden-naar-ijzersterk-inzicht', 'brand-research-venture-from-vague-to-veracious-vision-with-iron-clad-insights'],
  ['de-ins-en-outs-van-een-sterke-merkpersoonlijkheid', 'the-ins-and-outs-of-a-strong-brand-personality'],
]

const legalPairs: Record<string, string> = {
  '/algemene-voorwaarden': '/en/general-conditions',
  '/privacy-statement': '/en/privacy-policy',
  '/cookiebeleid': '/en/cookie-policy',
}

const basePairs: Record<string, string> = {
  '/': '/en',
  '/diensten': '/en/services',
  '/over-ons': '/en/about-us',
  '/werk': '/en/work',
  '/updates': '/en/updates',
  '/contact': '/en/contact',
}

export const localePath = (path: string, lang: Lang): string => {
  if (lang === 'nl') return path
  if (path.startsWith('/en')) return path
  if (path.startsWith('#')) return path
  if (basePairs[path]) return basePairs[path]
  if (legalPairs[path]) return legalPairs[path]
  if (path.startsWith('/diensten/')) {
    const slug = path.slice('/diensten/'.length)
    if (enServiceSlugs.includes(slug)) return `/en/services/${slug}`
    const index = servicePairs.indexOf(slug)
    return index >= 0 ? `/en/services/${enServiceSlugs[index]}` : '/en/services'
  }
  if (path.startsWith('/werk/')) return path.replace('/werk/', '/en/work/')
  if (path.startsWith('/updates/')) {
    const slug = path.slice('/updates/'.length)
    if (articlePairs.some(([, en]) => en === slug)) return `/en/updates/${slug}`
    const pair = articlePairs.find(([nl]) => nl === slug)
    return pair ? `/en/updates/${pair[1]}` : '/en/updates'
  }
  return `/en${path}`
}

/** Map any route to the requested language. */
export const switchLocalePath = (path: string, target: Lang): string => {
  if (target === 'en') return localePath(path, 'en')
  if (path === '/en') return '/'
  const direct = Object.entries(basePairs).find(([, en]) => en === path)
  if (direct) return direct[0]
  const legal = Object.entries(legalPairs).find(([, en]) => en === path)
  if (legal) return legal[0]
  if (path.startsWith('/en/services/')) {
    const slug = path.slice('/en/services/'.length)
    const index = enServiceSlugs.indexOf(slug)
    return index >= 0 ? `/diensten/${servicePairs[index]}` : '/diensten'
  }
  if (path.startsWith('/en/work/')) return path.replace('/en/work/', '/werk/')
  if (path.startsWith('/en/updates/')) {
    const slug = path.slice('/en/updates/'.length)
    const pair = articlePairs.find(([, en]) => en === slug)
    return pair ? `/updates/${pair[0]}` : '/updates'
  }
  return '/'
}

type Copy = {
  services: { sub: string; statement: string; intro: string; cta: string; practiceEyebrow: string; practiceTitle: string; viewWork: string; selectedWork: string }
  service: { back: string; why: string; plan: string; approach: string; faqLead: string; faqCta: string; more: string }
  about: {
    sub: string; introEyebrow: string; introLead: string; intro: string[]
    manifestoEyebrow: string; manifestoTitle: string; manifesto: string[]
    valuesEyebrow: string; valuesTitleA: string; valuesTitleB: string; valuesLead: string
    team: string; join: string; joinLink: string
  }
  work: { hint: string; view: string; explore: string }
  updates: { all: string; inspiration: string; read: string; filter: string }
  article: { back: string; by: string; toc: string; cta: string; ctaLink: string }
  contact: {
    call: string; mail: string; address: string; eyebrow: string; title: string
    thanks: string; thanksBody: string; name: string; namePh: string; email: string; emailPh: string
    phone: string; phonePh: string; company: string; companyPh: string; help: string
    choose: string; options: string[]; message: string; messagePh: string; send: string
    lab: string; newBusiness: string; newBusinessBody: string; openMaps: string
  }
  case: { work: string; intro: string; team: string; teamCta: string; overview: string; overviewLead: string; next: string }
  notFound: { title: string; body: string; home: string; work: string }
  legalFallback: string
}

export const siteCopy: Record<Lang, Copy> = {
  nl: {
    services: {
      sub: 'Onze diensten',
      statement: 'DCX is meer dan CX, UI of UX. Het is de chemie tussen merk, design, proces en techniek.',
      intro: 'Het is de combinatie van alles wat leidt tot een goede ervaring: de chemie tussen een diep geloof in het merk, goed design, uitstekende processen, de nieuwste technologie en weten wat klanten verwachten. In vier fasen brengen we die ingrediënten samen.',
      cta: 'Plan een kennismaking',
      practiceEyebrow: 'In de praktijk',
      practiceTitle: 'Van merkstrategie tot platform: zo brengen we merk, design en technologie samen.',
      viewWork: 'Bekijk ons werk',
      selectedWork: 'Selected work',
    },
    service: {
      back: 'Alle diensten', why: 'Waarom', plan: 'Plan een kennismaking', approach: 'Onze aanpak',
      faqLead: 'Veelgestelde vragen over', faqCta: 'Stel je vraag', more: 'Verder kijken',
    },
    about: {
      sub: 'Creatief lab voor digitale makers', introEyebrow: 'Wij zijn Mandelo',
      introLead: 'Een creatief lab van strategen, designers en developers. Sinds 2014 werken we aan merken met een overtuiging.',
      intro: [
        'Vanuit ons Creative Lab in Amersfoort werken we met merken samen. Geen lange lijnen. De mensen met wie je aan tafel zit, zijn ook de mensen die onderzoeken, bedenken, ontwerpen en maken.',
        'De digitale wereld verandert snel. Daar kijken we optimistisch naar. Naar nieuwe technologie, nieuwe manieren van werken en ideeën die gisteren nog niet mogelijk waren. Niet omdat alles nieuw moet, maar omdat het altijd beter kan.',
      ],
      manifestoEyebrow: 'Onze overtuiging', manifestoTitle: "An optimistic view on what's next",
      manifesto: [
        'Vanuit ons Creative Lab in Amersfoort werken we met merken samen. Geen lange lijnen. De mensen met wie je aan tafel zit, zijn ook de mensen die onderzoeken, bedenken, ontwerpen en maken.',
        'De digitale wereld verandert snel. Daar kijken we optimistisch naar. Naar nieuwe technologie, nieuwe manieren van werken en ideeën die gisteren nog niet mogelijk waren. Niet omdat alles nieuw moet, maar omdat het altijd beter kan. Het beste werk ontstaat wanneer verschillende disciplines, ideeën en mensen samen komen.',
      ],
      valuesEyebrow: 'Merkwaarden', valuesTitleA: 'Waar we', valuesTitleB: 'voor staan.', valuesLead: 'Drie overtuigingen die elke keuze bepalen.',
      team: 'Ons team', join: 'Word onderdeel van ons creatieve digital team', joinLink: 'Neem contact op',
    },
    work: { hint: 'Scroll om te verkennen', view: 'View', explore: 'Werk canvas, scroll om te verkennen' },
    updates: { all: 'Alle', inspiration: 'Inspiratie', read: 'min. leestijd', filter: 'Filter updates' },
    article: {
      back: 'Terug naar updates', by: 'Door', toc: 'In dit artikel',
      cta: 'Benieuwd wat dit voor jouw merk betekent?', ctaLink: 'Plan een kennismaking',
    },
    contact: {
      call: 'Bel ons:', mail: 'Mail ons:', address: 'Adres:', eyebrow: 'Tell us more', title: 'Vertel ons over je plannen.',
      thanks: 'Bedankt voor je bericht.', thanksBody: 'We nemen zo snel mogelijk contact met je op.',
      name: 'Naam', namePh: 'Je naam', email: 'E-mail', emailPh: 'naam@bedrijf.nl', phone: 'Telefoon', phonePh: '+31 6 12 34 56 78',
      company: 'Bedrijf', companyPh: 'Bedrijfsnaam', help: 'Waar kunnen we mee helpen?', choose: 'Kies een onderwerp',
      options: ['Merkstrategie en branding', 'Website of digitaal platform', 'Digital Customer Experience', 'Growth en optimalisatie', 'Iets anders'],
      message: 'Bericht', messagePh: 'Vertel ons kort over het merk, de ambitie en de planning.', send: 'Verstuur bericht',
      lab: 'Creative Lab', newBusiness: 'Nieuwe business', newBusinessBody: 'Plan een kennismaking. We denken graag mee over de volgende stap.', openMaps: 'Open in Maps',
    },
    case: {
      work: 'Werk', intro: 'Introductie', team: 'Team', teamCta: 'Ook met dit team werken?',
      overview: 'Overzicht', overviewLead: 'Beeld uit het project, van identiteit tot interface.', next: 'Next case',
    },
    notFound: {
      title: 'Deze pagina is er niet.', body: 'Misschien is de link verouderd. Ga terug naar de homepage of bekijk ons werk.',
      home: 'Naar home', work: 'Bekijk werk',
    },
    legalFallback: 'Juridisch',
  },
  en: {
    services: {
      sub: 'Our services',
      statement: 'DCX is more than CX, UI or UX. It is the chemistry between brand, design, process and technology.',
      intro: 'It is the combination of everything that leads to a great experience: the chemistry between a deep belief in the brand, good design, excellent processes, the latest technology and knowing what customers expect. We bring those ingredients together in four phases.',
      cta: 'Schedule an introduction',
      practiceEyebrow: 'In practice',
      practiceTitle: 'From brand strategy to platform: this is how we bring brand, design and technology together.',
      viewWork: 'View our work',
      selectedWork: 'Selected work',
    },
    service: {
      back: 'All services', why: 'Why', plan: 'Schedule an introduction', approach: 'Our approach',
      faqLead: 'Frequently asked questions about', faqCta: 'Ask your question', more: 'More services',
    },
    about: {
      sub: 'A creative lab for digital makers', introEyebrow: 'We are Mandelo',
      introLead: 'A creative lab of strategists, designers and developers. Since 2014 we have worked on brands with conviction.',
      intro: [
        'From our Creative Lab in Amersfoort, we work together with brands. No long lines of communication. The people you sit down with are also the people who research, conceive, design and build.',
        'The digital world is changing fast. We look at that with optimism. At new technology, new ways of working and ideas that were not possible yesterday. Not because everything has to be new, but because it can always be better.',
      ],
      manifestoEyebrow: 'Our conviction', manifestoTitle: "An optimistic view on what's next",
      manifesto: [
        'From our Creative Lab in Amersfoort, we work together with brands. No long lines of communication. The people you sit down with are also the people who research, conceive, design and build.',
        'The digital world is changing fast. We look at that with optimism. At new technology, new ways of working and ideas that were not possible yesterday. Not because everything has to be new, but because it can always be better. The best work happens when different disciplines, ideas and people come together.',
      ],
      valuesEyebrow: 'Brand values', valuesTitleA: 'What we', valuesTitleB: 'stand for.', valuesLead: 'Three convictions that shape every choice.',
      team: 'Our team', join: 'Become part of our creative digital team', joinLink: 'Get in touch',
    },
    work: { hint: 'Scroll to explore', view: 'View', explore: 'Work canvas, scroll to explore' },
    updates: { all: 'All', inspiration: 'Inspiration', read: 'min. read', filter: 'Filter updates' },
    article: {
      back: 'Back to updates', by: 'By', toc: 'In this article',
      cta: 'Curious what this means for your brand?', ctaLink: 'Schedule an introduction',
    },
    contact: {
      call: 'Call us:', mail: 'Email us:', address: 'Address:', eyebrow: 'Tell us more', title: 'Tell us about your plans.',
      thanks: 'Thank you for your message.', thanksBody: 'We will get back to you as soon as possible.',
      name: 'Name', namePh: 'Your name', email: 'Email', emailPh: 'name@company.com', phone: 'Phone', phonePh: '+31 6 12 34 56 78',
      company: 'Company', companyPh: 'Company name', help: 'How can we help?', choose: 'Choose a subject',
      options: ['Brand strategy and branding', 'Website or digital platform', 'Digital Customer Experience', 'Growth and optimisation', 'Something else'],
      message: 'Message', messagePh: 'Tell us briefly about the brand, the ambition and the timeline.', send: 'Send message',
      lab: 'Creative Lab', newBusiness: 'New business', newBusinessBody: 'Schedule an introduction. We are happy to think about the next step.', openMaps: 'Open in Maps',
    },
    case: {
      work: 'Work', intro: 'Introduction', team: 'Team', teamCta: 'Want to work with this team?',
      overview: 'Overview', overviewLead: 'Images from the project, from identity to interface.', next: 'Next case',
    },
    notFound: {
      title: 'This page does not exist.', body: 'The link may be outdated. Go back home or take a look at our work.',
      home: 'Go home', work: 'View work',
    },
    legalFallback: 'Legal',
  },
}
