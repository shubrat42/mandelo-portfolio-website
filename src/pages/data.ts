export type Discipline = {
  number: string
  title: string
  intro: string
  items: string[]
}

export const disciplines: Discipline[] = [
  {
    number: '01',
    title: 'Strategy',
    intro:
      'Het merkfundament bepaalt waar een organisatie voor staat en geeft richting aan elke keuze die volgt. We leggen vast wat de strategie, het verhaal en de positie in de markt gaat worden.',
    items: ['Merkstrategie', 'Positionering', 'Merkarchitectuur', 'Missie en visie', 'Merkwaarden', 'Doelgroepen en klantreis'],
  },
  {
    number: '02',
    title: 'Brand',
    intro:
      'Een identiteit maakt de strategie zichtbaar, zodat mensen het merk herkennen voordat ze een woord hebben gelezen. We ontwikkelen het concept, de identiteit en het systeem waarmee het merk overal klopt.',
    items: ['Merkconcept', 'Logo en visuele identiteit', 'Beeldtaal', 'Designsysteem', 'Brand guidelines', 'Templates voor presentaties, documenten en social'],
  },
  {
    number: '03',
    title: 'Digital',
    intro:
      'Online wordt het merk ervaren: daar maken klanten contact, vergelijken ze en beslissen ze. We ontwerpen en bouwen websites en platformen die het merk waarmaken en die je team zelf beheert.',
    items: ['Structuur en UX', 'UI-design', 'Websiteontwikkeling', 'Multisite', 'E-commerce', 'Contentmigratie', 'Integraties', 'Digitale platformen'],
  },
  {
    number: '04',
    title: 'Growth',
    intro:
      'Een DCX is nooit af. Na de livegang blijven we als vast team betrokken, met een vaste maandprijs en elk kwartaal een planning gericht op wat de meeste impact heeft.',
    items: ['Design', 'Development', 'PR en social media', 'SEO en GEO', 'Content-automatisering', 'Data en rapportage', 'Hosting en beheer'],
  },
]

export const values = [
  {
    title: 'Blijf nieuwsgierig.',
    text: 'Er is altijd meer om te ontdekken.',
    color: 'green',
  },
  {
    title: 'Maak het relevant.',
    text: 'Niet alles wat kan, hoeft.',
    color: 'pink',
  },
  {
    title: 'Werk samen.',
    text: 'Verschillende perspectieven maken beter werk.',
    color: 'orange',
  },
  {
    title: 'Kijk vooruit.',
    text: "An optimistic view on what's next.",
    color: 'dark',
  },
]

export const team = [
  { name: 'Theo', role: 'Founder', image: '/images/pages/team-theo.jpg' },
  { name: 'Yvonne', role: 'Operations Manager', image: '/images/pages/team-yvonne.jpg' },
  { name: 'Carmen', role: 'UX Designer', image: '/images/pages/team-carmen.jpg' },
  { name: 'Rens', role: 'Digital Designer', image: '/images/pages/team-rens.jpg' },
  { name: 'Peter', role: 'Developer', image: '/images/pages/team-peter.jpg' },
  { name: 'Dick', role: 'Service', image: '/images/pages/team-dick.jpg' },
  { name: 'Dyonne', role: 'Product Manager', image: '/images/pages/team-dyonne.jpg' },
]

export type UpdateCategory = 'News' | 'Inspiratie' | 'Interview'

export type Update = {
  slug: string
  category: UpdateCategory
  title: string
  minutes: number
  date: string
  image: string
  intro: string
  body: string[]
}

export const updates: Update[] = [
  {
    slug: 'een-dcx-is-nooit-af',
    category: 'News',
    title: 'Een DCX is nooit af. Ook die van ons niet.',
    minutes: 4,
    date: '16 oktober 2026',
    image: '/images/pages/updates-1.jpg',
    intro:
      'Een Digital Customer Experience is geen eindstation. Het is een levend systeem dat meebeweegt met je merk, je klanten en de technologie van vandaag.',
    body: [
      'Daarom blijven we na de livegang betrokken. Met een vast team, een vaste maandprijs en elk kwartaal een planning gericht op wat de meeste impact heeft.',
      'We kijken niet alleen naar wat er technisch mogelijk is, maar vooral naar wat je klant op dat moment nodig heeft. Soms is dat een nieuwe flow, soms een scherper verhaal en soms gewoon minder ruis.',
      'Een DCX is nooit af. Dat is geen tekortkoming, maar het uitgangspunt.',
    ],
  },
  {
    slug: 'mandelo-methodology',
    category: 'Inspiratie',
    title: 'Zoom in, zoom out, connect: zo werkt de Mandelo Methodology',
    minutes: 4,
    date: '16 oktober 2026',
    image: '/images/pages/updates-2.jpg',
    intro:
      'Goede digitale ervaringen ontstaan niet in één rechte lijn. Ze vragen om afstand, detail en steeds opnieuw verbinding.',
    body: [
      'Met de Mandelo Methodology zoomen we eerst uit: wat is de positie van het merk, wie is de klant en welke beweging moet er worden gemaakt?',
      'Daarna zoomen we in op de details die het verschil maken. De toon van een knop, de cadans van een pagina, de rust tussen twee schermen.',
      'En dan verbinden we alles weer. Strategie, design en techniek als één ervaring.',
    ],
  },
  {
    slug: 'van-websites-naar-dcx',
    category: 'Inspiratie',
    title: 'Van websites naar Digital Customer Experiences: hoe Mandelo veranderde',
    minutes: 4,
    date: '16 oktober 2026',
    image: '/images/pages/updates-3.jpg',
    intro:
      'We bouwden ooit websites. Vandaag ontwerpen we de complete digitale relatie tussen merk en klant.',
    body: [
      'Dat verschil zit niet alleen in wat we maken, maar in hoe we ernaar kijken. Een website is een plek. Een DCX is een reis.',
      'Die reis begint vaak ver voor de eerste klik en eindigt lang na de laatste. Elk contactmoment is onderdeel van het merk.',
      'Daarom werken strategen, designers en developers bij ons vanaf dag één in hetzelfde team.',
    ],
  },
  {
    slug: 'peter-vermaas',
    category: 'Interview',
    title: "Front-end developer Peter Vermaas: ‘De merkgedreven aanpak maakt mijn werk verfijnder’",
    minutes: 5,
    date: '16 oktober 2026',
    image: '/images/pages/updates-4.jpg',
    intro:
      'Peter bouwt bij Mandelo de ervaring die klanten zien. Volgens hem begint goed front-end werk niet bij code, maar bij begrip.',
    body: [
      '“Als je weet waarom een merk bestaat, kun je betere technische keuzes maken. Een animatie is dan niet alleen mooi, maar vertelt iets.”',
      'Hij werkt graag in korte lijnen met design. “We hoeven niet eerst een perfecte tekening te hebben. We ontwerpen en bouwen samen.”',
      'Het mooiste compliment? Dat de techniek onzichtbaar wordt en de ervaring vanzelfsprekend voelt.',
    ],
  },
  {
    slug: 'merkonderzoek',
    category: 'Inspiratie',
    title: 'Merkonderzoek: van vaag vermoeden naar ijzersterk inzicht',
    minutes: 4,
    date: '16 oktober 2026',
    image: '/images/pages/updates-5.jpg',
    intro:
      'Een merk dat alleen op gevoel vaart, mist richting. Onderzoek maakt zichtbaar wat klanten werkelijk drijft.',
    body: [
      'We combineren gesprekken, data en marktanalyse. Niet om een dik rapport te vullen, maar om keuzes scherper te maken.',
      'Het resultaat is een fundament waarop strategie, identiteit en ervaring kunnen voortbouwen.',
      'Inzicht is geen eindpunt. Het is de start van een beter gesprek.',
    ],
  },
  {
    slug: 'merkpersoonlijkheid',
    category: 'Inspiratie',
    title: 'De ins en outs van een sterke merkpersoonlijkheid',
    minutes: 5,
    date: '16 oktober 2026',
    image: '/images/pages/updates-6.jpg',
    intro:
      'Mensen herkennen een merk niet aan zijn logo, maar aan hoe het zich gedraagt. Persoonlijkheid maakt dat gedrag consistent.',
    body: [
      'Een sterke persoonlijkheid is geen laagje over de werkelijkheid. Het is een keuze die terugkomt in taal, beeld, interactie en service.',
      'Hoe duidelijker die keuze, hoe makkelijker je als team dezelfde afweging maakt.',
      'Niet omdat er één juiste toon bestaat, maar omdat je weet welke toon bij je past.',
    ],
  },
]

export type CaseStudy = {
  slug: string
  title: string
  subtitle?: string
  tags: string[]
  year: string
  image: string
  intro: string[]
  sections: { heading: string; body: string }[]
  quote: { text: string; author: string }
  gallery: string[]
}

export const cases: CaseStudy[] = [
  {
    slug: 'body-clinic',
    title: 'Body Clinic',
    subtitle: 'De kwaliteit van de kliniek, voelbaar in elke klik',
    tags: ['UX', 'UI'],
    year: '2025',
    image: '/images/work-body-clinic.jpg',
    intro: [
      'The Body Clinic is al ruim vijftien jaar een begrip in botox, fillers, ooglidcorrecties en huidverzorging. Vanuit twaalf locaties in Nederland werkt een team van professionals aan een breed aanbod behandelingen.',
      'Met een 9,0 en meer dan 3.400 beoordelingen is het de best gewaardeerde kliniek van het land. Die waardering komt ergens vandaan: eerlijk advies en behandelingen die uit respect voor de cliënt voortkomen.',
    ],
    sections: [
      {
        heading: 'De opgave',
        body: 'De basis van de branding stond, maar was nog niet compleet genoeg voor wat The Body Clinic vandaag nodig heeft. Wie een cosmetische behandeling overweegt, oriënteert zich lang en twijfelt. Dat vraagt om zachtheid en vertrouwen, terwijl de uitstraling tegelijk high-end en professioneel moet zijn.',
      },
      {
        heading: 'De aanpak',
        body: 'Mandelo heeft de bestaande branding doorontwikkeld en de website gebouwd op een combinatie van beleving en informatie. De grote hoeveelheid content is opnieuw geordend per behandeling en per locatie, zodat bezoekers meteen vinden wat ze zoeken.',
      },
      {
        heading: 'Het resultaat',
        body: 'Een website die high-end, modern en medisch professioneel oogt, en tegelijk warm en toegankelijk aanvoelt. Behandelingen, klinieken, specialisten en ervaringen krijgen elk een logische plek, op desktop én mobiel.',
      },
    ],
    quote: {
      text: 'Kwaliteit voel je niet in woorden, maar in elk contactmoment.',
      author: 'The Body Clinic',
    },
    gallery: ['/images/work-body-clinic.jpg', '/images/pages/updates-2.jpg'],
  },
  {
    slug: 'reco',
    title: 'RECO',
    subtitle: 'Eén merk voor twintig vestigingen',
    tags: ['Branding', 'UX', 'UI', 'Marketing'],
    year: '2025',
    image: '/images/work-reco.jpg',
    intro: [
      'RECO herstelt autoschade voor leasemaatschappijen, verzekeraars, dealerholdings en particulieren. Twintig vestigingen, meer dan vierhonderd vakmensen, verspreid over Nederland. Die schaal ontstond door overnames.',
      'RECO is toonaangevend in de schadeherstelbranche. Niet door het hardst te roepen, maar door het elke dag te bewijzen.',
    ],
    sections: [
      {
        heading: 'De opgave',
        body: 'Elke overname bracht een eigen naam en eigen identiteit mee. Een wirwar van benamingen waarin het geheel onzichtbaar bleef. De ambitie was helder: extern laten zien dat RECO een autoriteit is in schadeherstel en zichtbaar is in elke regio.',
      },
      {
        heading: 'De aanpak',
        body: 'Er kwam één identiteit voor alle vestigingen, die zich bewust onderscheidt in de branche. Van een R-monogram tot typografie, van website tot de digitale uitstraling per vestiging: alles komt samen in één merk.',
      },
      {
        heading: 'Het resultaat',
        body: 'Een uitgesproken, karaktervolle vormtaal, ondersteund door echte fotografie van eigen vakmensen. Zo wordt het vakmanschap zichtbaar dat eerder buiten beeld bleef.',
      },
    ],
    quote: {
      text: 'Niet door het hardst te roepen, maar door het elke dag te bewijzen.',
      author: 'RECO',
    },
    gallery: ['/images/work-reco.jpg', '/images/pages/updates-5.jpg'],
  },
  {
    slug: 'fish-tales',
    title: 'Fish Tales',
    subtitle: 'Seafood with a story',
    tags: ['UX', 'UI', 'E-commerce'],
    year: '2025',
    image: '/images/work-fish-tales.jpg',
    intro: [
      'Het populaire vismerk Fish Tales komt voort uit twintig jaar reizen, vissen en koken met bijzondere visserijgemeenschappen over de hele wereld.',
      'Fish Tales is onderdeel van een beweging: The Seafood Revolution, met volledige transparantie, directe samenwerking met vissers en één missie: fish for future generations.',
    ],
    sections: [
      {
        heading: 'De opgave',
        body: 'De bestaande website was statisch, weinig interactief en bood nauwelijks ruimte om de rijke verhalen van vissers, recepten en producten echt de aandacht te geven. Inspiratie en verkoop moesten in dezelfde beweging samenkomen.',
      },
      {
        heading: 'De aanpak',
        body: 'Mandelo ontwikkelde een compleet online platform op een headless fundament met Strapi CMS. Interactieve pagina’s brengen de vissers en hun vangst in beeld, en meer dan 150 recepten geven het merk een plek in de keuken.',
      },
      {
        heading: 'Het resultaat',
        body: 'Een digitale en dynamische omgeving waarin het verhaal achter de vis voelbaar wordt voor een breed publiek. Verkopen loopt via een naadloze Shopify-integratie.',
      },
    ],
    quote: {
      text: 'Fish for future generations.',
      author: 'Fish Tales',
    },
    gallery: ['/images/work-fish-tales.jpg', '/images/pages/updates-6.jpg'],
  },
  {
    slug: 'aerodynamics',
    title: 'Aerodynamics',
    subtitle: 'Smooth journeys. Private skies.',
    tags: ['Branding', 'UX', 'UI'],
    year: '2024',
    image: '/images/work-aerodynamics.jpg',
    intro: [
      'Aerodynamics is sinds 1986 de eerste private jet broker van Nederland. Omdat het bedrijf geen eigen vloot bezit, is het advies niet gebonden aan één type toestel.',
      'Een klein team, vaste contactpersonen en de mentaliteit om de klant volledig te ontzorgen. Die aanpak leverde in veertig jaar een toonaangevende naam op.',
    ],
    sections: [
      {
        heading: 'De opgave',
        body: 'De uitstraling hoorde nog bij de vorige generatie: behoudend en klassiek. Het vertrouwen dat in veertig jaar is opgebouwd, zit vast aan een beeld dat klanten herkennen. Vernieuwen mocht dus niet betekenen dat alles overboord ging.',
      },
      {
        heading: 'De aanpak',
        body: 'Mandelo ontwikkelde een nieuwe identiteit die aansluit bij de tweede generatie, zonder afbreuk te doen aan de naam. Er zit beweging in, maar de uitstraling blijft kalm en exclusief.',
      },
      {
        heading: 'Het resultaat',
        body: 'De identiteit is doorgevoerd over alle communicatie. Met een maatwerk prijsfunctionaliteit zien bezoekers zelf al op de website wat een vlucht ongeveer kost. Het gesprek begint pas als ze er klaar voor zijn.',
      },
    ],
    quote: {
      text: 'Smooth journeys. Private skies.',
      author: 'Aerodynamics',
    },
    gallery: ['/images/work-aerodynamics.jpg', '/images/pages/updates-3.jpg'],
  },
]

export const articleBySlug = (slug: string) => updates.find((u) => u.slug === slug)
export const caseBySlug = (slug: string) => cases.find((c) => c.slug === slug)
