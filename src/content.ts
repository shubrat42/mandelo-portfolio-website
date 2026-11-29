export type Lang = 'nl' | 'en'

export type Project = {
  title: string
  tags: string[]
  image: string
  href: string
}

export const projects: Project[] = [
  {
    title: 'Companial',
    tags: ['UX', 'UI', 'Strategy', 'Branding'],
    image: '/images/work-companial.jpg',
    href: '/werk/companial',
  },
  {
    title: 'Body Clinic',
    tags: ['UX', 'UI'],
    image: '/images/work-body-clinic.jpg',
    href: '/werk/body-clinic',
  },
  {
    title: 'RECO',
    tags: ['UX', 'UI', 'Marketing'],
    image: '/images/work-reco.jpg',
    href: '/werk/reco',
  },
  {
    title: 'Fish Tales',
    tags: ['UX', 'UI'],
    image: '/images/work-fish-tales.jpg',
    href: '/werk/fish-tales',
  },
  {
    title: 'Aerodynamics',
    tags: ['Branding', 'Strategy', 'UI'],
    image: '/images/work-aerodynamics.jpg',
    href: '/werk/aerodynamics',
  },
]

export const heroCards = [
  { src: '/images/hero-reco-logo.jpg', alt: 'RECO: logo op donkergroene achtergrond', position: 'c1' },
  { src: '/images/hero-fish-tales.jpg', alt: 'Fish Tales: blikken tonijn', position: 'c2' },
  { src: '/images/hero-aerodynamics-phone.jpg', alt: 'Aerodynamics: boarding pass en website op een smartphone', position: 'c3' },
  { src: '/images/hero-aerodynamics-desktop.jpg', alt: 'Aerodynamics: website op een desktopscherm', position: 'c4' },
  { src: '/images/hero-bodyclinic-phone.jpg', alt: 'The Body Clinic: website op een smartphone', position: 'c5' },
  { src: '/images/hero-reco-billboard.jpg', alt: 'RECO: campagnebeeld op een reclamezuil', position: 'c6' },
]

export const clients = [
  { name: 'The Gym Society', logo: '/images/61f621a7cd00c71e335bd97739319037.svg', url: 'https://thegymsociety.com/' },
  { name: 'Fish Tales', logo: '/images/508c03b8a319a743f3b98c074558e2b3.svg', url: 'https://www.fish-tales.com/' },
  { name: 'Tonzon', logo: '/images/0b4d424fc2713706e5f863f4862b0225.svg', url: 'https://tonzon.nl/' },
  { name: 'Conservepack', logo: '/images/ed3b5cc68271e82b7857432e42789c76.svg', url: 'https://www.conservepack.com/nl' },
  { name: 'RECO', logo: '/images/637d00338833824427da3c8d4f9b8448.svg', url: 'https://reco.nl/' },
  { name: 'Aerodynamics', logo: '/images/61e615e7aed517dd5605acf6c4a0bf63.svg', url: 'https://www.aerodynamics.nl/' },
  { name: 'LeadBot', logo: '/images/0e7984f801aac94e7ff7f7ba17a03f35.svg', url: 'https://www.leadbot.nl/' },
  { name: 'Erdee Media Groep', logo: '/images/5f5d874b50863faaaa012951ab09ffa5.svg', url: 'https://www.erdeemediagroep.nl/' },
  { name: 'LeadLogic', logo: '/images/5dc7d27adf876a5bea9e60466d58af1d.svg', url: 'https://www.leadlogic.nl/' },
  { name: 'The Media Image', logo: '/images/d27b3f680284a00de6c06a01d89ca267.svg', url: 'https://the-media-image.com/' },
  { name: 'Novature', logo: '/images/d35620bba8ad6628f34788ca1fa444a9.svg', url: 'https://www.novature.com/' },
  { name: 'Nutribites', logo: '/images/3f6d2e26f52fa6261c8f11e18b1cf5d7.svg', url: 'https://www.nutribites.nl/' },
  { name: 'Accordis', logo: '/images/0e328cc79f41b21016a5c598bffaf486.svg', url: 'https://www.accordis.nl/' },
  { name: 'Sequal', logo: '/images/4a224ab2a00def2e28f03b7b1bc102c0.svg', url: 'https://www.sequal.nl/' },
  { name: 'Goudzaken', logo: '/images/6b201f793b8947d4ee35894f7a89c302.svg', url: 'https://www.goudzaken.nl/' },
  { name: 'The Trainee Company', logo: '/images/c8f48677a7721c4b9aaf442e83fe60cc.svg', url: 'https://www.thetraineecompany.nl/' },
]

export const nl = {
  menu: {
    menu: 'MENU',
    close: 'SLUIT',
    main: [
      { label: 'Diensten', href: '/diensten', image: '/images/menu-diensten.jpg' },
      { label: 'Werk', href: '/werk', image: '/images/menu-werk.jpg' },
      { label: 'Over ons', href: '/over-ons', image: '/images/menu-overons.jpg' },
    ],
    secondary: [
      { label: 'Updates', href: '/updates' },
      { label: 'Contact', href: '/contact' },
    ],
    socials: [
      { label: 'INSTAGRAM', href: 'https://www.instagram.com/mandelo.agency/' },
      { label: 'FACEBOOK', href: 'https://www.facebook.com/mandelo.nl/' },
      { label: 'LINKEDIN', href: 'https://nl.linkedin.com/company/mandeloagency' },
    ],
  },
  hero: {
    words: ['Digital', 'made', 'human'],
    subtitle: 'Digital Customer Experiences. DCX.',
  },
  intro: {
    titleA: 'Elke klant verdient',
    titleB: 'de ',
    accent: 'beste ervaring.',
    body: 'Persoonlijk, moeiteloos en een echte weerspiegeling van je merk. Met precies dezelfde aandacht voor detail, of klanten je nu persoonlijk spreken of online. Want een goede ervaring is een menselijke ervaring: ze ziet mensen als mensen, niet als datapunten. Die momenten maken wij online: ervaringen op maat voor elk scherm, thuis, op kantoor of onderweg. Wij noemen het DCX: Digital Customer Experiences.',
    cta: 'Bekijk onze diensten',
  },
  work: {
    titleA: 'Selected',
    titleB: 'work',
    progressLabel: 'Scroll door ons werk',
  },
  method: {
    title: 'The Mandelo Methodology',
    body: 'Een goede ervaring komt samen in één moment: in de hand van de klant, aan het bureau of onderweg. Hoe moeitelozer dat moment voelt, hoe meer werk er achter de schermen is gedaan. Dat werk is de Mandelo Methodology.',
    cards: [
      {
        title: 'Zoom in',
        body: 'We beginnen met inzoomen op je doelen, je klanten en wat zij écht van je verwachten en nodig hebben.',
        image: '/images/5f224211ffaf46a57edd150b52bfa136.svg',
        alt: 'Illustratie van een hand',
      },
      {
        title: 'Zoom out',
        body: 'Dan zoomen we uit en kijken hoe merk, design, processen en technologie samen de customer journey vormen.',
        image: '/images/57d53d604a7328b46e61a56493ec4a0a.svg',
        alt: 'Illustratie van een wegwijzer',
      },
      {
        title: 'Connect',
        body: 'Wij verbinden alles rond de klant tot DCX: helder, samenhangend en gebouwd voor je klanten én je organisatie.',
        image: '/images/eb522d31f57693b2b1635e60728d0ed5.svg',
        alt: 'Illustratie van een planeet',
      },
    ],
  },
  tech: {
    title: 'Technology changes. People still matter.',
    body: 'Technologie is een van de ingrediënten van een goede DCX, maar nooit het doel. AI helpt ons sneller onderzoeken, meer itereren en slimmer bouwen. Toch maken we geen werk waarvan het belangrijkste argument is dat het met AI is gemaakt. Juist nu iedereen dezelfde technologie heeft, maken merk, creativiteit en eigenheid het verschil. Daarom blijft de techniek achter de schermen en wordt wat je klanten zien en voelen juist menselijker. Dat is Digital made human.',
    cta: 'Plan een kennismaking',
  },
  clients: {
    title: 'Een selectie van onze opdrachtgevers',
  },
  footer: {
    ctaA: 'Is jouw merk al klaar',
    ctaB: 'voor onze chemie?',
    ctaLink: 'Plan een kennismaking',
    email: 'info@mandelo.nl',
    phone: '+31 33 798 11 77',
    tagline: 'Digital Customer Experiences',
    address: ['Nijverheidsweg-Noord', '66B', 'Amersfoort'],
    linksTitle: 'Links',
    links: [
      { label: 'Diensten', href: '/diensten' },
      { label: 'Werk', href: '/werk' },
      { label: 'Over ons', href: '/over-ons' },
      { label: 'Updates', href: '/updates' },
      { label: 'Contact', href: '/contact' },
    ],
    socials: [
      { label: 'INSTAGRAM', href: 'https://www.instagram.com/mandelo.agency/' },
      { label: 'FACEBOOK', href: 'https://www.facebook.com/mandelo.nl/' },
      { label: 'AWWWARDS', href: 'https://www.awwwards.com/sites/mandelo' },
      { label: 'LINKEDIN', href: 'https://nl.linkedin.com/company/mandeloagency' },
    ],
    copyright: '© Copyright 2026',
    legal: [
      { label: 'Algemene voorwaarden', href: '/algemene-voorwaarden' },
      { label: 'Privacy statement', href: '/privacy-statement' },
      { label: 'Cookiebeleid', href: '/cookiebeleid' },
    ],
    mapTitle: 'Nijverheidsweg-Noord 66B',
    mapCity: 'Amersfoort',
  },
}

export const en: typeof nl = {
  menu: {
    menu: 'MENU',
    close: 'CLOSE',
    main: [
      { label: 'Services', href: '/diensten', image: '/images/menu-diensten.jpg' },
      { label: 'Work', href: '/werk', image: '/images/menu-werk.jpg' },
      { label: 'About us', href: '/over-ons', image: '/images/menu-overons.jpg' },
    ],
    secondary: [
      { label: 'Updates', href: '/updates' },
      { label: 'Contact', href: '/contact' },
    ],
    socials: [
      { label: 'INSTAGRAM', href: 'https://www.instagram.com/mandelo.agency/' },
      { label: 'FACEBOOK', href: 'https://www.facebook.com/mandelo.nl/' },
      { label: 'LINKEDIN', href: 'https://nl.linkedin.com/company/mandeloagency' },
    ],
  },
  hero: {
    words: ['Digital', 'made', 'human'],
    subtitle: 'Digital Customer Experiences. DCX.',
  },
  intro: {
    titleA: 'Every customer deserves the',
    titleB: '',
    accent: 'best experience.',
    body: 'Personal, effortless and a true reflection of your brand. With exactly the same attention to detail, whether customers meet you in person or online. Because a great experience is a human experience: it sees people as people, not as data points. We create those moments online: tailored experiences for every screen, at home, at the office or on the move. We call it DCX: Digital Customer Experiences.',
    cta: 'Explore our services',
  },
  work: {
    titleA: 'Selected',
    titleB: 'work',
    progressLabel: 'Scroll through our work',
  },
  method: {
    title: 'The Mandelo Methodology',
    body: 'A great experience comes together in a single moment: in the customer’s hand, at their desk or on the move. The more effortless that moment feels, the more work has gone on behind the scenes. That work is the Mandelo Methodology.',
    cards: [
      {
        title: 'Zoom in',
        body: 'We start by zooming in on your goals, your customers and what they truly expect and need from you.',
        image: '/images/5f224211ffaf46a57edd150b52bfa136.svg',
        alt: 'Illustration of a hand',
      },
      {
        title: 'Zoom out',
        body: 'Then we zoom out and look at how brand, design, processes and technology shape the customer journey together.',
        image: '/images/57d53d604a7328b46e61a56493ec4a0a.svg',
        alt: 'Illustration of a signpost',
      },
      {
        title: 'Connect',
        body: 'We connect everything around the customer into DCX: clear, coherent and built for your customers and your organisation.',
        image: '/images/eb522d31f57693b2b1635e60728d0ed5.svg',
        alt: 'Illustration of a planet',
      },
    ],
  },
  tech: {
    title: 'Technology changes. People still matter.',
    body: 'Technology is one of the ingredients of great DCX, but never the goal. AI helps us research faster, iterate more and build smarter. Yet we do not make work whose main selling point is that it was made with AI. Precisely now that everyone has the same technology, brand, creativity and individuality make the difference. That is why the technology stays behind the scenes, and what your customers see and feel becomes more human. That is Digital made human.',
    cta: 'Schedule an introduction',
  },
  clients: {
    title: 'A selection of our clients',
  },
  footer: {
    ctaA: 'Is your brand ready',
    ctaB: 'for our chemistry?',
    ctaLink: 'Schedule an introduction',
    email: 'info@mandelo.nl',
    phone: '+31 33 798 11 77',
    tagline: 'Digital Customer Experiences',
    address: ['Nijverheidsweg-Noord 66B', 'Amersfoort'],
    linksTitle: 'Links',
    links: [
      { label: 'Services', href: '/diensten' },
      { label: 'Work', href: '/werk' },
      { label: 'About us', href: '/over-ons' },
      { label: 'Updates', href: '/updates' },
      { label: 'Contact', href: '/contact' },
    ],
    socials: [
      { label: 'INSTAGRAM', href: 'https://www.instagram.com/mandelo.agency/' },
      { label: 'FACEBOOK', href: 'https://www.facebook.com/mandelo.nl/' },
      { label: 'AWWWARDS', href: 'https://www.awwwards.com/sites/mandelo' },
      { label: 'LINKEDIN', href: 'https://nl.linkedin.com/company/mandeloagency' },
    ],
    copyright: '© Copyright 2026',
    legal: [
      { label: 'General conditions', href: '/algemene-voorwaarden' },
      { label: 'Privacy policy', href: '/privacy-statement' },
      { label: 'Cookie policy', href: '/cookiebeleid' },
    ],
    mapTitle: 'Nijverheidsweg-Noord 66B',
    mapCity: 'Amersfoort',
  },
}

export const copy = { nl, en }
