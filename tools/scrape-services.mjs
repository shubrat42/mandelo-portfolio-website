import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
const base = 'http://127.0.0.1:9222'
const outDir = 'tools/og-data'
const imgDir = 'public/images/services'
fs.mkdirSync(outDir, { recursive: true })
fs.mkdirSync(imgDir, { recursive: true })
const slugs = `merkconcept integraties visuele-identiteit merkarchitectuur brand-guidelines websiteontwikkeling merkwaarden beeldtaal design pr-en-social-media content-automatisering merkstrategie structuur-en-ux templates development hosting-en-beheer positionering ui-design e-commerce multisite seo-en-geo data-en-rapportage digitale-platformen designsysteem missie-en-visie doelgroepen-en-klantreis contentmigratie`.split(' ')
const target = await (await fetch(`${base}/json/new?about:blank`, { method: 'PUT' })).json()
const ws = new WebSocket(target.webSocketDebuggerUrl)
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej })
let id = 0
const pending = new Map()
ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(JSON.stringify(m.error))) : p.res(m.result) } }
const send = (method, params = {}) => new Promise((res, rej) => { const mid = ++id; pending.set(mid, { res, rej }); ws.send(JSON.stringify({ id: mid, method, params })) })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const evalJS = async (expression) => (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value
await send('Page.enable'); await send('Runtime.enable')
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false })

const downloaded = new Map()
async function download(src, prefix, width) {
  if (!src) return null
  const key = src
  if (downloaded.has(key)) return downloaded.get(key)
  const hash = crypto.createHash('md5').update(src).digest('hex').slice(0, 10)
  const file = `${prefix}-${hash}.webp`
  const dest = path.join(imgDir, file)
  if (!fs.existsSync(dest)) {
    const next = `https://www.mandelo.agency/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=88`
    const res = await fetch(next)
    if (!res.ok) { console.log('  ! img fail', res.status, src.slice(0, 80)); return null }
    fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()))
  }
  const val = `/images/services/${file}`
  downloaded.set(key, val)
  return val
}

const all = []
for (const slug of slugs) {
  await send('Page.navigate', { url: 'https://www.mandelo.agency/diensten/' + slug })
  await sleep(3600)
  const h = await evalJS('document.body.scrollHeight')
  await evalJS(`(async()=>{for(let y=0;y<${h};y+=750){scrollTo(0,y);await new Promise(r=>setTimeout(r,40))}scrollTo(0,0)})()`)
  await sleep(450)
  const raw = await evalJS(`JSON.stringify((()=>{try{
    const q=(s,r=document)=>r.querySelector(s), qa=(s,r=document)=>[...r.querySelectorAll(s)];
    const txt=e=>(e?.innerText||'').replace(/\\s+/g,' ').trim();
    const img=e=>{const i=e?.querySelector('img'); if(!i)return null; const u=new URL(i.currentSrc||i.src,location.href); return u.searchParams.get('url')?decodeURIComponent(u.searchParams.get('url')):i.src};
    const main=q('main');
    const introSec=qa('main section').find(s=>q('p.body-xl',s));
    const steps=qa('.step-item').map(s=>({n:txt(q('.step-item__content__number',s)),title:txt(q('h3',s)),text:txt(q('p',s)),image:img(s)}));
    const benefitSec=qa('main section').find(s=>q('.benefit-card',s));
    const benefits=qa('.benefit-card').map(c=>({n:txt(q('.benefit-card__index',c)),title:txt(q('h3',c)),text:txt(q('p',c))}));
    const faqSec=qa('main section').find(s=>{const h=q('h2',s);return h&&txt(h)==='FAQ'});
    const faq=faqSec?qa('li',faqSec).filter(li=>q('button',li)).map(li=>({q:txt(q('button span',li)),a:qa('p',li).map(p=>txt(p)).join('\\n')})):[];
    return {
      slug:location.pathname.split('/').pop(), h1:txt(q('h1')), subtitle:txt(q('h4.subtitle')),
      heroImg:img(q('header')), portrait:img(q('.contact-cta__inner')),
      introTitle:txt(introSec?.querySelector('h2')),
      paragraphs:qa('p',introSec).map(p=>({cls:p.className,txt:txt(p)})),
      steps, benefitsTitle:txt(benefitSec?.querySelector('h2')), benefits,
      faq, h:document.body.scrollHeight
    }
  }catch(e){return {error:String(e)}}})())`)
  const data = JSON.parse(raw)
  if (data.error) { console.log('ERR', slug, data.error); continue }
  data.heroLocal = await download(data.heroImg, 'hero', 1600)
  data.portraitLocal = await download(data.portrait, 'portrait', 96)
  for (const step of data.steps) step.imageLocal = await download(step.image, 'step', 900)
  all.push(data)
  console.log(slug, '|', data.h1, '| faq', data.faq.length, '| intro', data.introTitle, '| h', data.h)
}
fs.writeFileSync(path.join(outDir, 'services.json'), JSON.stringify(all, null, 1))
console.log('TOTAL', all.length, 'images', fs.readdirSync(imgDir).length)
ws.close()
