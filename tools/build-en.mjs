import fs from 'node:fs'
const read=(p)=>JSON.parse(fs.readFileSync(p,'utf8'))
const clean=(s)=>String(s).replace(/\s+/g,' ').trim()
const enServices=read('tools/og-data/en-services.json')
const enArticles=read('tools/og-data/en-articles.json')
const nlCases=read('tools/og-data/cases.json')
const nlAbout=read('tools/og-data/about.json')
const nlWork=read('tools/og-data/work.json')
const nlServices=read('tools/og-data/services.json')

const services=enServices.map(s=>({
  slug:s.slug,
  title:clean(s.h1),
  subtitle:clean(s.subtitle),
  introTitle:clean(s.introTitle),
  paragraphs:s.paragraphs.map(p=>({lead:p.cls.includes('body-xl'),text:clean(p.txt)})),
  hero:s.heroLocal,
  portrait:s.portraitLocal,
  steps:s.steps.map(st=>({n:clean(st.n),title:clean(st.title),text:clean(st.text),image:st.imageLocal})),
  benefitsTitle:clean(s.benefitsTitle),
  benefits:s.benefits.map(b=>({n:clean(b.n),title:clean(b.title),text:clean(b.text)})),
  faq:s.faq.map(f=>({q:clean(f.q),a:f.a.split('\n').map(clean).filter(Boolean)})),
}))

// English case copy, with the same image sets as the Dutch pages.
const rollup=fs.readFileSync('tools/og-data/en-cases-dump.txt','utf8')
const chunks=rollup.split(/======== https:\/\/www\.mandelo\.agency\/en\/work\//).slice(1)
const roles={'Theo van de Kamp':'Founder','Yvonne Brouwer':'Operations Manager','Carmen Rozendaal':'UX Designer','Rens Bruinekreeft':'Digital Designer','Peter Vermaas':'Developer','Dick Stijnen':'Service','Dyonne Sabel':'Product Manager','Matthijs Zoet':'Brand Designer','Marianne':'Brand Designer','David Mouw':'Digital Marketeer','Jan-Barend den Ouden':'Developer','Eugene Cilliers':'Developer','Sem':'Designer'}
const caseOut=[]
for(const chunk of chunks){
  const lines=chunk.split('\n').map(s=>s.trim())
  const slug=lines[0].split(' ')[0]
  const body=chunk.replace(/^.*?\n\s*\nH \d+\s*/s,'').split(/\nIMGS /)[0]
  const segs=body.split(/\n\s*\n/).map(s=>clean(s)).filter(Boolean)
  const hadInlineIntro=/\s*INTRODUCTION$/.test(segs[0])
  const title=segs[0].replace(/\s*INTRODUCTION$/, '')
  let i=1, subtitle=''
  if(!hadInlineIntro&&segs[i]&&!/^(INTRODUCTION|CHALLENGE|SOLUTION|TEAM|OVERVIEW|NEXT CASE)$/.test(segs[i])){subtitle=segs[i];i++}
  const sections={intro:[],challenge:[],solution:[]}
  let cur='intro'
  for(;i<segs.length;i++){
    let s=segs[i]
    if(s==='INTRODUCTION'){cur='intro';continue}
    if(s==='CHALLENGE'){cur='challenge';continue}
    if(s==='SOLUTION'){cur='solution';continue}
    if(/^(TEAM|OVERVIEW|NEXT CASE)\b/.test(s))break
    if(s.startsWith('Want to work on a brand'))continue
    if(/^\d+$/.test(s))continue
    sections[cur].push(s)
  }
  const base=nlCases.find(c=>c.slug===slug)
  caseOut.push({
    slug,title,subtitle,
    intro:sections.intro,
    sections:[{label:'Challenge',paragraphs:sections.challenge},{label:'Solution',paragraphs:sections.solution}],
    team:base.team.map(t=>({name:t.name,image:t.local,role:roles[t.name]||''})),
    gallery:base.gallery.map(g=>g.local),
  })
  console.log(slug,'|',title,'| intro',sections.intro.length,'chal',sections.challenge.length,'sol',sections.solution.length)
}

// English updates
const order=[
  ['how-we-transformed-into-a-branding-agency','Inspiration','From websites to Digital Customer Experiences: how Mandelo changed','4'],
  ['front-end-developer-peter-vermaas-a-brand-led-approach-makes-my-work-more-refined','Interview','Front-end developer Peter Vermaas: ‘A brand-led approach makes my work more refined’','5'],
  ['zoom-in-zoom-out-connect-the-mandelo-methodology','Inspiration','Zoom in, zoom out, connect: the Mandelo Methodology','5'],
  ['a-website-is-never-finished-ours-isnt-either','News','A DCX is never finished. Ours isn’t either.','4'],
  ['brand-research-venture-from-vague-to-veracious-vision-with-iron-clad-insights','Inspiration','Brand research: venture from vague to veracious vision with iron-clad insights','4'],
  ['the-ins-and-outs-of-a-strong-brand-personality','Inspiration','The ins and outs of a strong brand personality','5'],
  ['insight-1','Inspiration','How you become a valuable brand with identity','5'],
]
const nlImages={
  'a-website-is-never-finished-ours-isnt-either':'/images/articles/card-f4246ecdff.webp',
  'zoom-in-zoom-out-connect-the-mandelo-methodology':'/images/articles/card-29b237c870.webp',
  'how-we-transformed-into-a-branding-agency':'/images/articles/card-676df9d9b1.webp',
  'front-end-developer-peter-vermaas-a-brand-led-approach-makes-my-work-more-refined':'/images/articles/card-850edfd5ee.webp',
  'brand-research-venture-from-vague-to-veracious-vision-with-iron-clad-insights':'/images/articles/card-4e144402d2.webp',
  'the-ins-and-outs-of-a-strong-brand-personality':'/images/articles/card-ad8ce5a2e1.webp',
  'insight-1':'/images/articles/card-16f02609aa.webp',
}
const updateOut=order.map(([slug,category,title,minutes])=>{
  const a=enArticles.articles.find(x=>x.slug===slug)
  return {
    slug,category,title,
    minutes:parseInt(minutes,10),
    date:'Oct 16',
    image:nlImages[slug],
    author:(a?.authorAlt||'').replace(/^Portret van /,'').replace(/, Mandelo$/,'')||'Mandelo',
    authorImage:a?.authorLocal,
    blocks:a?.blocks||[],
  }
})

// English about
const enAbout=fs.readFileSync('tools/og-data/en-about-dump.txt','utf8')
const ranges=(s)=>{const m=s.split(/\n\s*\n/).map(clean).filter(Boolean);return m}
const aboutSegs=ranges(enAbout.split('our magic')[1]?.split('IMGS')[0]||'')
const team=nlAbout.teamUnique.map(t=>({name:t.name.split(' ')[0],fullName:t.name,role:t.role,image:t.local}))
const collage=nlAbout.imgs.filter(i=>i.top>1500&&i.top<1800).slice(0,7).map(i=>({src:i.local,alt:i.alt,w:i.w,h:i.h,top:i.top}))
const valueImgs=nlAbout.imgs.filter(i=>i.top>6600&&i.top<7300).slice(0,3).map(i=>i.local)
const marquee=nlAbout.imgs.filter(i=>i.top>10000&&i.top<10800).slice(0,3).map(i=>i.local)
const values=[
  {title:'Stay curious.',text:'There is always more to discover.',color:'green',image:valueImgs[0]},
  {title:'Make it relevant.',text:'Not everything that is possible is necessary.',color:'pink',image:valueImgs[1]},
  {title:'Work together.',text:'Different perspectives make better work.',color:'orange',image:valueImgs[2]},
]

// Services overview
const disciplines=[
  {number:'01',title:'Strategy',intro:'The brand foundation defines what an organisation stands for and gives direction to every choice that follows. We capture what the strategy, the story and the position in the market will be.',items:['Brand strategy','Positioning','Brand architecture','Mission and vision','Brand values','Audiences and customer journey']},
  {number:'02',title:'Brand',intro:'An identity makes the strategy visible, so people recognise the brand before they have read a word. We develop the concept, the identity and the system that keep the brand consistent everywhere.',items:['Brand concept','Logo and visual identity','Imagery','Design system','Brand guidelines','Templates for presentations, documents and social']},
  {number:'03',title:'Digital',intro:'Online is where the brand is experienced: where customers make contact, compare and decide. We design and build websites and platforms that deliver on the brand and that your team manages itself.',items:['Structure and UX','UI design','Website development','Multisite','E-commerce','Content migration','Integrations','Digital platforms']},
  {number:'04',title:'Growth',intro:'A DCX is never finished. After launch, we stay involved as a dedicated team, with a fixed monthly fee and a quarterly plan focused on what has the most impact.',items:['Design','Development','PR and social media','SEO and GEO','Content automation','Data and reporting','Hosting and maintenance']},
]
const enTitleToSlug=Object.fromEntries(services.map(s=>[s.title,s.slug]))
const disciplineLinks=Object.fromEntries(disciplines.flatMap(d=>d.items.map(label=>[label,enTitleToSlug[label]||(label.startsWith('Templates')?'templates':'')])))

// Legal
const legalData=read('tools/og-data/en-legal.json')
const legal={}
for(const [slug,items] of Object.entries(legalData)){
  legal[slug]={
    title:items.find(x=>x.tag==='h1')?.text||'Legal',
    blocks:items.filter(x=>x.tag!=='h1'),
  }
}

const tiles=nlWork.tiles.map(t=>({href:t.href.replace('/werk/','/en/work/'),image:t.local,x:t.x,y:t.y,w:t.w,h:t.h,text:t.txt}))

const out=`/* Auto-generated from the English mandelo.agency content. */
export type EnServicePage = {
  slug: string; title: string; subtitle: string; introTitle: string
  paragraphs: { lead: boolean; text: string }[]
  hero: string; portrait: string
  steps: { n: string; title: string; text: string; image: string }[]
  benefitsTitle: string; benefits: { n: string; title: string; text: string }[]
  faq: { q: string; a: string[] }[]
}
export const enServicePages: EnServicePage[] = ${JSON.stringify(services,null,1)}
export const enCaseDetails = ${JSON.stringify(caseOut,null,1)}
export const enUpdates = ${JSON.stringify(updateOut,null,1)}
export const enAbout = {
  heroTitle: 'The people behind our magic',
  heroSub: 'A creative lab for digital makers',
  introLead: 'A creative lab of strategists, designers and developers. Since 2014 we have worked on brands with conviction.',
  intro: [
    'From our Creative Lab in Amersfoort, we work together with brands. No long lines of communication. The people you sit down with are also the people who research, conceive, design and build.',
    'The digital world is changing fast. We look at that with optimism. At new technology, new ways of working and ideas that were not possible yesterday. Not because everything has to be new, but because it can always be better.',
  ],
  manifesto: [
    'From our Creative Lab in Amersfoort, we work together with brands. No long lines of communication. The people you sit down with are also the people who research, conceive, design and build.',
    'The digital world is changing fast. We look at that with optimism. At new technology, new ways of working and ideas that were not possible yesterday. Not because everything has to be new, but because it can always be better. The best work happens when different disciplines, ideas and people come together.',
  ],
  values: ${JSON.stringify(values,null,1)},
  collage: ${JSON.stringify(collage,null,1)},
  marquee: ${JSON.stringify(marquee,null,1)},
  team: ${JSON.stringify(team,null,1)},
}
export const enDisciplines = ${JSON.stringify(disciplines,null,1)}
export const enDisciplineLinks: Record<string, string> = ${JSON.stringify(disciplineLinks,null,1)}
export const enWorkTiles = ${JSON.stringify(tiles,null,1)}
export const enLegal = ${JSON.stringify(legal,null,1)}
export const enServiceBySlug = (slug: string) => enServicePages.find((s) => s.slug === slug)
export const enCaseBySlug = (slug: string) => enCaseDetails.find((s) => s.slug === slug)
export const enUpdateBySlug = (slug: string) => enUpdates.find((s) => s.slug === slug)
`
fs.writeFileSync('src/pages/ogContentEn.ts',out)
console.log('written',out.length,'bytes; legal',Object.keys(legal))
