const base='http://127.0.0.1:9222'
const urls=process.argv.slice(2)
const target=await (await fetch(`${base}/json/new?about:blank`,{method:'PUT'})).json()
const ws=new WebSocket(target.webSocketDebuggerUrl)
await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej})
let id=0; const pending=new Map()
ws.onmessage=(e)=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const p=pending.get(m.id);pending.delete(m.id);m.error?p.rej(new Error(JSON.stringify(m.error))):p.res(m.result)}}
const send=(method,params={})=>new Promise((res,rej)=>{const mid=++id;pending.set(mid,{res,rej});ws.send(JSON.stringify({id:mid,method,params}))})
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms))
const ev=async(x)=>(await send('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true})).result.value
await send('Page.enable');await send('Runtime.enable')
await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false})
for(const url of urls){
  await send('Page.navigate',{url}); await sleep(4000)
  const h=await ev('document.body.scrollHeight')
  await ev(`(async()=>{for(let y=0;y<${h};y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,40))}scrollTo(0,0)})()`)
  await sleep(500)
  const out=await ev(`JSON.stringify({
    h:document.body.scrollHeight,
    text:document.querySelector('main')?.innerText,
    imgs:[...document.querySelectorAll('main img')].map(i=>({src:(()=>{const u=new URL(i.currentSrc||i.src,location.href);return u.searchParams.get('url')?decodeURIComponent(u.searchParams.get('url')):i.src})(),alt:i.alt})),
    heads:[...document.querySelectorAll('main h1,main h2,main h3')].map(x=>({tag:x.tagName,txt:x.textContent.replace(/\\s+/g,' ').trim()}))
  })`)
  console.log('\n\n========',url,'========\n')
  const d=JSON.parse(out)
  console.log('H',d.h)
  console.log(d.text)
  console.log('IMGS',JSON.stringify(d.imgs))
}
ws.close()
