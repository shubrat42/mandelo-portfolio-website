import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
const base='http://127.0.0.1:9222'
const imgDir='public/images/work';fs.mkdirSync(imgDir,{recursive:true})
const target=await (await fetch(`${base}/json/new?about:blank`,{method:'PUT'})).json()
const ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej})
let id=0;const pending=new Map();ws.onmessage=(e)=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const p=pending.get(m.id);pending.delete(m.id);m.error?p.rej(new Error(JSON.stringify(m.error))):p.res(m.result)}}
const send=(method,params={})=>new Promise((res,rej)=>{const mid=++id;pending.set(mid,{res,rej});ws.send(JSON.stringify({id:mid,method,params}))})
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));const ev=async(x)=>(await send('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true})).result.value
await send('Page.enable');await send('Runtime.enable');await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false})
await send('Page.navigate',{url:'https://www.mandelo.agency/werk'});await sleep(5000)
const raw=await ev(`JSON.stringify((()=>{
  const links=[...document.querySelectorAll('a[href^="/werk/"]')];
  const canvas=links[0]?.closest('[style*="transform"], .cursor-grab, [data-drag]')||links[0]?.parentElement;
  const base=canvas?.getBoundingClientRect();
  return links.map(a=>{const r=a.getBoundingClientRect();const img=a.querySelector('img');const u=img?new URL(img.currentSrc||img.src,location.href):null;return {href:a.getAttribute('href'),x:Math.round(r.left-base.left),y:Math.round(r.top-base.top),w:Math.round(r.width),h:Math.round(r.height),src:u&&u.searchParams.get('url')?decodeURIComponent(u.searchParams.get('url')):img?.src,alt:img?.alt,txt:a.innerText,pos:img?getComputedStyle(img).objectPosition:'',fit:img?getComputedStyle(img).objectFit:''}})
})())`)
const tiles=JSON.parse(raw)
const downloaded=new Map()
async function dl(src){if(!src)return null;if(downloaded.has(src))return downloaded.get(src);const hash=crypto.createHash('md5').update(src).digest('hex').slice(0,10);const name=`tile-${hash}.webp`;const dest=path.join(imgDir,name);if(!fs.existsSync(dest)){const r=await fetch(`https://www.mandelo.agency/_next/image?url=${encodeURIComponent(src)}&w=1080&q=90`);if(!r.ok){console.log('!',r.status);return null};fs.writeFileSync(dest,Buffer.from(await r.arrayBuffer()))}const v=`/images/work/${name}`;downloaded.set(src,v);return v}
for(const t of tiles){t.local=await dl(t.src)}
const uniq=[...new Map(tiles.map(t=>[t.href,t.href])).keys()]
fs.writeFileSync('tools/og-data/work.json',JSON.stringify({tiles,unique:uniq},null,1))
console.log('tiles',tiles.length,'unique',uniq.length,'imgs',fs.readdirSync(imgDir).length)
console.log(tiles.slice(0,5))
ws.close()
