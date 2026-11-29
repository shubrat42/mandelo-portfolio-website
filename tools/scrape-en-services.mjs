import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
const base='http://127.0.0.1:9222'
const imgDir='public/images/services';fs.mkdirSync(imgDir,{recursive:true})
const slugs=`audiences-and-customer-journey brand-guidelines ui-design integrations mission-and-vision visual-identity templates development content-automation hosting-and-maintenance positioning website-development design brand-values imagery structure-and-ux e-commerce digital-platforms pr-and-social-media data-and-reporting brand-concept design-system multisite content-migration seo-and-geo brand-strategy brand-architecture`.split(' ')
const target=await (await fetch(`${base}/json/new?about:blank`,{method:'PUT'})).json()
const ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej})
let id=0;const pending=new Map();ws.onmessage=(e)=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const p=pending.get(m.id);pending.delete(m.id);m.error?p.rej(new Error(JSON.stringify(m.error))):p.res(m.result)}}
const send=(method,params={})=>new Promise((res,rej)=>{const mid=++id;pending.set(mid,{res,rej});ws.send(JSON.stringify({id:mid,method,params}))})
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));const ev=async(x)=>(await send('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true})).result.value
await send('Page.enable');await send('Runtime.enable');await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false})
const downloaded=new Map()
async function dl(src,prefix,width){
  if(!src)return null
  if(downloaded.has(src+prefix))return downloaded.get(src+prefix)
  const hash=crypto.createHash('md5').update(src).digest('hex').slice(0,10)
  const name=`en-${prefix}-${hash}.webp`;const dest=path.join(imgDir,name)
  if(!fs.existsSync(dest)){
    let r=await fetch(`https://www.mandelo.agency/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=90`)
    if(!r.ok)r=await fetch(src)
    if(!r.ok){console.log('!',r.status,src.slice(-30));return null}
    fs.writeFileSync(dest,Buffer.from(await r.arrayBuffer()))
  }
  const v=`/images/services/${name}`;downloaded.set(src+prefix,v);return v
}
const all=[]
for(const slug of slugs){
  await send('Page.navigate',{url:'https://www.mandelo.agency/en/services/'+slug});await sleep(3400)
  const h=await ev('document.body.scrollHeight')
  await ev(`(async()=>{for(let y=0;y<${h};y+=750){scrollTo(0,y);await new Promise(r=>setTimeout(r,40))}scrollTo(0,0)})()`);await sleep(400)
  const raw=await ev(`JSON.stringify((()=>{try{
    const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)];
    const txt=e=>(e?.textContent||'').replace(/\\s+/g,' ').trim();
    const iu=i=>{const u=new URL(i.currentSrc||i.src,location.href);return u.searchParams.get('url')?decodeURIComponent(u.searchParams.get('url')):i.src};
    const main=q('main');
    const introSec=qa('main section').find(s=>q('p.body-xl',s));
    const steps=qa('.step-item').map(s=>({n:txt(q('.step-item__content__number',s)),title:txt(q('h3',s)),text:txt(q('p',s)),image:q('img',s)?iu(q('img',s)):null}));
    const benefitSec=qa('main section').find(s=>q('.benefit-card',s));
    const benefits=qa('.benefit-card').map(c=>({n:txt(q('.benefit-card__index',c)),title:txt(q('h3',c)),text:txt(q('p',c))}));
    const faqSec=qa('main section').find(s=>{const h=q('h2',s);return h&&txt(h)==='FAQ'});
    const faq=faqSec?qa('li',faqSec).filter(li=>q('button',li)).map(li=>({q:txt(q('button span',li)),a:qa('p',li).map(p=>txt(p)).join('\\n')})):[];
    const headerImgs=qa('header img').map(i=>({src:iu(i),alt:i.alt,w:Math.round(i.getBoundingClientRect().width)}));
    return {slug:location.pathname.split('/').pop(),h1:txt(q('h1')),subtitle:txt(q('h4.subtitle')),
      heroImgs:headerImgs, portrait:headerImgs.find(i=>/^Portrait of/i.test(i.alt))?.src||headerImgs[0]?.src,
      introTitle:txt(introSec?.querySelector('h2')),
      paragraphs:qa('p',introSec).map(p=>({cls:p.className,txt:txt(p)})),
      steps, benefitsTitle:txt(benefitSec?.querySelector('h2')), benefits, faq, h:document.body.scrollHeight}
  }catch(e){return {error:String(e)}}})())`)
  const d=JSON.parse(raw)
  if(d.error){console.log('ERR',slug,d.error);continue}
  const wide=d.heroImgs.find(i=>!/^Portrait of/i.test(i.alt)&&i.w>300)||d.heroImgs[d.heroImgs.length-1]
  d.heroLocal=await dl(wide?.src,'hero',1920)
  d.portraitLocal=await dl(d.portrait,'portrait',96)
  for(const s of d.steps)s.imageLocal=await dl(s.image,'step',750)
  all.push(d)
  console.log(slug,'|',d.h1,'| faq',d.faq.length,'| h',d.h)
}
fs.writeFileSync('tools/og-data/en-services.json',JSON.stringify(all,null,1))
console.log('TOTAL',all.length)
ws.close()
