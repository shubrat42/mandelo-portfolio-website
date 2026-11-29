import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
const base='http://127.0.0.1:9222'
const imgDir='public/images/services';fs.mkdirSync(imgDir,{recursive:true})
const file='tools/og-data/services.json'
const data=JSON.parse(fs.readFileSync(file,'utf8'))
const target=await (await fetch(`${base}/json/new?about:blank`,{method:'PUT'})).json()
const ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej})
let id=0;const pending=new Map();ws.onmessage=(e)=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const p=pending.get(m.id);pending.delete(m.id);m.error?p.rej(new Error(JSON.stringify(m.error))):p.res(m.result)}}
const send=(method,params={})=>new Promise((res,rej)=>{const mid=++id;pending.set(mid,{res,rej});ws.send(JSON.stringify({id:mid,method,params}))})
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));const ev=async(x)=>(await send('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true})).result.value
await send('Page.enable');await send('Runtime.enable');await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false})
const downloaded=new Map()
async function dl(src){
  if(!src)return null
  if(downloaded.has(src))return downloaded.get(src)
  const hash=crypto.createHash('md5').update(src).digest('hex').slice(0,10)
  const name=`hero-${hash}.webp`;const dest=path.join(imgDir,name)
  if(!fs.existsSync(dest)){
    let r=await fetch(`https://www.mandelo.agency/_next/image?url=${encodeURIComponent(src)}&w=1920&q=90`)
    if(!r.ok){r=await fetch(src)}
    if(!r.ok){console.log('!',r.status,src.slice(-30));return null}
    fs.writeFileSync(dest,Buffer.from(await r.arrayBuffer()))
  }
  const v=`/images/services/${name}`;downloaded.set(src,v);return v
}
for(const page of data){
  await send('Page.navigate',{url:'https://www.mandelo.agency/diensten/'+page.slug});await sleep(2600)
  const raw=await ev(`JSON.stringify([...document.querySelectorAll('header img')].map(i=>{const u=new URL(i.currentSrc||i.src,location.href);return {src:u.searchParams.get('url')?decodeURIComponent(u.searchParams.get('url')):i.src,alt:i.alt,w:Math.round(i.getBoundingClientRect().width)}}))`)
  const imgs=JSON.parse(raw)
  const wide=imgs.find(i=>!/^Portret van/.test(i.alt)&&i.w>300)||imgs[imgs.length-1]
  if(wide){page.heroImg=wide.src;page.heroLocal=await dl(wide.src)}
  console.log(page.slug,'=>',wide?.alt,'|',wide?.w)
}
fs.writeFileSync(file,JSON.stringify(data,null,1))
ws.close()
