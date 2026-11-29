import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
const imgDir='public/images/cases'
const teamDir='public/images/team'
fs.mkdirSync(imgDir,{recursive:true});fs.mkdirSync(teamDir,{recursive:true})
const txt=fs.readFileSync('tools/og-data/cases-dump.txt','utf8')
const chunks=txt.split(/======== https:\/\/www\.mandelo\.agency\/werk\//).slice(1)
const downloaded=new Map()
async function dl(src,prefix,width,dir){
  if(!src)return null
  const key=prefix+src
  if(downloaded.has(key))return downloaded.get(key)
  const hash=crypto.createHash('md5').update(src).digest('hex').slice(0,10)
  const name=`${prefix}-${hash}.webp`;const dest=path.join(dir,name)
  if(!fs.existsSync(dest)){const r=await fetch(`https://www.mandelo.agency/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=90`);if(!r.ok){console.log('!',r.status,src.slice(-30));return null};fs.writeFileSync(dest,Buffer.from(await r.arrayBuffer()))}
  const v=`/${dir.replace('public/','')}/${name}`;downloaded.set(key,v);return v
}
const out=[]
for(const chunk of chunks){
  const lines=chunk.split('\n').map(s=>s.trim())
  const slug=lines[0].split(' ')[0]
  const imgLine=lines.find(l=>l.startsWith('IMGS '))
  const imgs=JSON.parse(imgLine.slice(5))
  let bodyText=chunk.slice(chunk.indexOf('\n'),imgLine?chunk.indexOf(imgLine):undefined)
  bodyText=bodyText.replace(/^\s*H \d+\s*/,'')
  const segs=bodyText.split(/\n\s*\n/).map(s=>s.replace(/\s+/g,' ').trim()).filter(Boolean)
  const title=segs[0]
  let i=1
  let subtitle=''
  if(segs[i]&&!/^INTRODUCTIE/i.test(segs[i])){subtitle=segs[i];i++}
  const sections={}
  let cur=''
  const cta=/^(Ook werken|Plan een kennismaking)/i
  for(;i<segs.length;i++){
    let s=segs[i].replace(/^INTRODUCTIE\s*/i,'');
    if(/^INTRODUCTIE/i.test(segs[i])){cur='intro';if(!s)continue}
    if(/^UITDAGING/i.test(s)){s=s.replace(/^UITDAGING\s*/i,'');cur='challenge';if(!s)continue}
    if(/^OPLOSSING/i.test(s)){s=s.replace(/^OPLOSSING\s*/i,'');cur='solution';if(!s)continue}
    if(false){cur='intro';continue}
    if(/^UITDAGING$/i.test(s)){cur='challenge';continue}
    if(/^OPLOSSING$/i.test(s)){cur='solution';continue}
    if(/^(TEAM|OVERZICHT|NEXT CASE)/i.test(s)){break}
    if(cta.test(s)){
      const p=s.split(/, dan kijken/)[0].replace(/Plan een kennismaking$/,'').trim()
      if(p&&!sections.solution?.includes(p)&&/Plan een kennismaking/.test(s)) continue
    }
    if(!cur)continue
    ;(sections[cur]??=[]).push(s)
  }
  const team=imgs.filter(x=>/^Portret van /.test(x.alt)).map(x=>({name:x.alt.replace(/^Portret van /,'').replace(/, Mandelo$/,''),src:x.src}))
  const gallery=imgs.filter(x=>!/^Portret van /.test(x.alt)).slice(0,-1)
  for(const t of team){t.local=await dl(t.src,'person',96,teamDir)}
  for(const g of gallery){g.local=await dl(g.src,'gallery',1080,imgDir)}
  out.push({slug,title,subtitle,intro:sections.intro||[],challenge:sections.challenge||[],solution:sections.solution||[],team,gallery})
  console.log(slug,'|',title,'|',subtitle,'| intro',sections.intro?.length,'chal',sections.challenge?.length,'sol',sections.solution?.length,'team',team.length,'gallery',gallery.length)
}
fs.writeFileSync('tools/og-data/cases.json',JSON.stringify(out,null,1))
console.log('images',fs.readdirSync(imgDir).length,'team',fs.readdirSync(teamDir).length)
