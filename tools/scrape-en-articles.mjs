import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
const base='http://127.0.0.1:9222'
const outDir='tools/og-data'
const imgDir='public/images/articles'
fs.mkdirSync(imgDir,{recursive:true})
const slugs=['a-website-is-never-finished-ours-isnt-either','zoom-in-zoom-out-connect-the-mandelo-methodology','how-we-transformed-into-a-branding-agency','front-end-developer-peter-vermaas-a-brand-led-approach-makes-my-work-more-refined','brand-research-venture-from-vague-to-veracious-vision-with-iron-clad-insights','the-ins-and-outs-of-a-strong-brand-personality','insight-1']
const target=await (await fetch(`${base}/json/new?about:blank`,{method:'PUT'})).json()
const ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej})
let id=0;const pending=new Map();ws.onmessage=(e)=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const p=pending.get(m.id);pending.delete(m.id);m.error?p.rej(new Error(JSON.stringify(m.error))):p.res(m.result)}}
const send=(method,params={})=>new Promise((res,rej)=>{const mid=++id;pending.set(mid,{res,rej});ws.send(JSON.stringify({id:mid,method,params}))})
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));const ev=async(x)=>(await send('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true})).result.value
await send('Page.enable');await send('Runtime.enable');await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false})
const downloaded=new Map()
async function dl(src,prefix,width){
  if(!src)return null
  if(downloaded.has(src))return downloaded.get(src)
  const hash=crypto.createHash('md5').update(src).digest('hex').slice(0,10)
  const name=`${prefix}-${hash}.webp`; const dest=path.join(imgDir,name)
  if(!fs.existsSync(dest)){const res=await fetch(`https://www.mandelo.agency/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=90`); if(!res.ok){console.log('!',res.status,src.slice(-40));return null};fs.writeFileSync(dest,Buffer.from(await res.arrayBuffer()))}
  const v=`/images/articles/${name}`;downloaded.set(src,v);return v
}
// index
await send('Page.navigate',{url:'https://www.mandelo.agency/en/updates'});await sleep(4200)
const idxRaw=await ev(`JSON.stringify([...document.querySelectorAll('main a[href^="/updates/"]')].map(a=>{const img=a.querySelector('img');const u=img?new URL(img.currentSrc||img.src,location.href):null;return {slug:a.getAttribute('href').split('/').pop(),txt:a.innerText,img:u&&u.searchParams.get('url')?decodeURIComponent(u.searchParams.get('url')):img?.src,alt:img?.alt}}))`)
const idx=JSON.parse(idxRaw)
for(const item of idx){item.imageLocal=await dl(item.img,'en-card',828)}
const articles=[]
for(const slug of slugs){
  await send('Page.navigate',{url:'https://www.mandelo.agency/en/updates/'+slug});await sleep(4300)
  const h=await ev('document.body.scrollHeight')
  await ev(`(async()=>{for(let y=0;y<${h};y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,40))}scrollTo(0,0)})()`);await sleep(400)
  const raw=await ev(`JSON.stringify((()=>{try{
    const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)];
    const txt=e=>(e?.textContent||'').replace(/\\s+/g,' ').trim();
    const iu=i=>{const u=new URL(i.currentSrc||i.src,location.href);return u.searchParams.get('url')?decodeURIComponent(u.searchParams.get('url')):i.src};
    const cols=qa('main div').filter(d=>{const c=(d.className||'').toString();return c.includes('md:col-start-5')&&c.includes('md:col-span-7')});
    const col=cols.sort((a,b)=>b.querySelectorAll('p').length-a.querySelectorAll('p').length)[0];
    const blocks=[];
    let cur={h:'',ps:[],li:[],img:null,imgAlt:''};
    const flush=()=>{if(cur.h||cur.ps.length||cur.li.length||cur.img){blocks.push(cur);cur={h:'',ps:[],li:[],img:null,imgAlt:''}}};
    for(const el of [...col.querySelectorAll('h2,p,li,img')]){
      if(el.tagName==='H2'){flush();cur.h=txt(el)}
      else if(el.tagName==='P'){if(!el.closest('li')){if(cur.img&&!cur.h&&!cur.ps.length){flush()}cur.ps.push(txt(el))}}
      else if(el.tagName==='LI'){const t=txt(el);if(t&&!cur.li.includes(t))cur.li.push(t)}
      else if(el.tagName==='IMG'){if(cur.h||cur.ps.length||cur.li.length){flush()}cur.img=iu(el);cur.imgAlt=el.alt}
    }
    flush();
    const meta=txt(q('main'));
    const min=(meta.match(/(\\d+)\\s*MIN/)||[])[1];
    const dm=meta.match(/(\\d{1,2})\\s+(JAN|FEB|MRT|APR|MEI|JUN|JUL|AUG|SEP|OKT|NOV|DEC)/i);
    const date=dm?dm[0]:'';
    const authorImg=qa('main img').find(i=>/Portret van/.test(i.alt));
    return {slug:location.pathname.split('/').pop(),title:txt(q('main h1')),minutes:min,date,authorAlt:authorImg?.alt||'',authorImg:authorImg?iu(authorImg):'',blocks}
  }catch(e){return {error:String(e)}}})())`)
  const a=JSON.parse(raw)
  if(a.error){console.log('ERR',slug,a.error);continue}
  for(const b of a.blocks){ if(b.img) b.imgLocal=await dl(b.img,'en-inline',1200) }
  a.authorLocal=await dl(a.authorImg,'en-author',96)
  articles.push(a)
  console.log(slug,'| blocks',a.blocks.length,'| h',h)
}
fs.writeFileSync(path.join(outDir,'articles.json'),JSON.stringify({index:idx,articles},null,1))
console.log('done, images',fs.readdirSync(imgDir).length)
ws.close()
