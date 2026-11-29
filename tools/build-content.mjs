import fs from 'node:fs'
const read=(p)=>JSON.parse(fs.readFileSync(p,'utf8'))
const services=read('tools/og-data/services.json')
const {index,articles}=read('tools/og-data/articles.json')
const casesRaw=read('tools/og-data/cases.json')
const about=read('tools/og-data/about.json')
const work=read('tools/og-data/work.json')

const clean=(s)=>s.replace(/\s+/g,' ').trim()

const serviceOut=services.map(s=>({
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

const roles={'Theo van de Kamp':'Founder','Yvonne Brouwer':'Operations Manager','Carmen Rozendaal':'UX Designer','Rens Bruinekreeft':'Digital Designer','Peter Vermaas':'Developer','Dick Stijnen':'Service','Dyonne Sabel':'Product Manager','Matthijs Zoet':'Brand Designer','Marianne':'Brand Designer','David Mouw':'Digital Marketeer','Jan-Barend den Ouden':'Developer','Eugene Cilliers':'Developer','Sem':'Designer'}
const caseOut=casesRaw.map(c=>{
  if(c.slug==='reco'){
    c.title='RECO';c.subtitle='';c.intro=[c.subtitle]
  }
  return {
    slug:c.slug,title:c.title,subtitle:c.subtitle,
    intro:c.intro,sections:[{label:'Uitdaging',paragraphs:c.challenge},{label:'Oplossing',paragraphs:c.solution}],
    team:c.team.map(t=>({name:t.name,image:t.local,role:roles[t.name]||''})),
    gallery:c.gallery.map(g=>g.local).filter(Boolean),
  }
})

const catMap={NEWS:'News',INSPIRATIE:'Inspiratie',INTERVIEW:'Interview'}
const updateOut=index.map(card=>{
  const lines=card.txt.split('\n').map(clean).filter(Boolean)
  const category=catMap[lines[0]]||'Inspiratie'
  const title=lines[1]
  const minutes=parseInt((lines[2]||'').replace(/\D/g,''),10)||4
  const date=(lines[3]||'').toLowerCase().replace(/\b\w/g,c=>c.toUpperCase())
  const article=articles.find(a=>a.slug===card.slug)
  return {slug:card.slug,category,title,minutes,date,image:card.imageLocal,author:article?.authorAlt?.replace(/^Portret van /,'').replace(/, Mandelo$/,'')||'Mandelo',authorImage:article?.authorLocal,blocks:article?.blocks||[]}
})

const collage=about.imgs.filter(i=>i.top>1500&&i.top<1800).slice(0,7).map(i=>({src:i.local,alt:i.alt,w:i.w,h:i.h,top:i.top}))
const valueImgs=about.imgs.filter(i=>i.top>6600&&i.top<7300).slice(0,3).map(i=>i.local)
const marquee=about.imgs.filter(i=>i.top>10000&&i.top<10800).slice(0,3).map(i=>i.local)
const team=about.teamUnique.map(t=>({name:t.name.split(' ')[0],fullName:t.name,role:t.role,image:t.local}))
const values=[
  {title:'Blijf nieuwsgierig.',text:'Er is altijd meer om te ontdekken.',color:'green',image:valueImgs[0]},
  {title:'Maak het relevant.',text:'Niet alles wat kan, hoeft.',color:'pink',image:valueImgs[1]},
  {title:'Werk samen.',text:'Verschillende perspectieven maken beter werk.',color:'orange',image:valueImgs[2]},
]
const tiles=work.tiles.map(t=>({href:t.href,image:t.local,x:t.x,y:t.y,w:t.w,h:t.h,text:t.txt}))

const out=`/* Auto-generated from the original mandelo.agency content. */
export type ServiceStep = { n: string; title: string; text: string; image: string }
export type ServiceBenefit = { n: string; title: string; text: string }
export type ServicePage = {
  slug: string; title: string; subtitle: string; introTitle: string
  paragraphs: { lead: boolean; text: string }[]
  hero: string; portrait: string
  steps: ServiceStep[]; benefitsTitle: string; benefits: ServiceBenefit[]
  faq: { q: string; a: string[] }[]
}
export const servicePages: ServicePage[] = ${JSON.stringify(serviceOut,null,1)}

export type CaseDetail = {
  slug: string; title: string; subtitle: string
  intro: string[]
  sections: { label: string; paragraphs: string[] }[]
  team: { name: string; image: string; role: string }[]
  gallery: string[]
}
export const caseDetails: CaseDetail[] = ${JSON.stringify(caseOut,null,1)}

export type ArticleBlock = { h: string; ps: string[]; li: string[]; img: string | null; imgAlt: string; imgLocal?: string }
export type UpdateEntry = {
  slug: string; category: 'News' | 'Inspiratie' | 'Interview'; title: string
  minutes: number; date: string; image: string; author: string; authorImage?: string; blocks: ArticleBlock[]
}
export const updateEntries: UpdateEntry[] = ${JSON.stringify(updateOut,null,1)}

export const aboutContent = {
  collage: ${JSON.stringify(collage,null,1)},
  values: ${JSON.stringify(values,null,1)},
  marquee: ${JSON.stringify(marquee,null,1)},
  team: ${JSON.stringify(team,null,1)},
}

export type WorkTile = { href: string; image: string; x: number; y: number; w: number; h: number; text: string }
export const workTiles: WorkTile[] = ${JSON.stringify(tiles,null,1)}
export const serviceBySlug = (slug: string) => servicePages.find((s) => s.slug === slug)
export const caseDetailBySlug = (slug: string) => caseDetails.find((s) => s.slug === slug)
export const updateBySlug = (slug: string) => updateEntries.find((s) => s.slug === slug)
`
fs.writeFileSync('src/pages/ogContent.ts',out)
console.log('written',out.length,'bytes')
