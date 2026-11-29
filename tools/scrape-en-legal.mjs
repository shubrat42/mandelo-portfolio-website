import fs from 'node:fs'
const base='http://127.0.0.1:9222'
const pages=[['general-conditions','https://www.mandelo.agency/en/general-conditions'],['privacy-policy','https://www.mandelo.agency/en/privacy-policy'],['cookie-policy','https://www.mandelo.agency/en/cookie-policy']]
const target=await (await fetch(`${base}/json/new?about:blank`,{method:'PUT'})).json()
const ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej})
let id=0;const pending=new Map();ws.onmessage=(e)=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const p=pending.get(m.id);pending.delete(m.id);m.error?p.rej(new Error(JSON.stringify(m.error))):p.res(m.result)}}
const send=(method,params={})=>new Promise((res,rej)=>{const mid=++id;pending.set(mid,{res,rej});ws.send(JSON.stringify({id:mid,method,params}))})
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));const ev=async(x)=>(await send('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true})).result.value
await send('Page.enable');await send('Runtime.enable')
const out={}
for(const [slug,url] of pages){
  await send('Page.navigate',{url});await sleep(3200)
  const raw=await ev(`JSON.stringify((()=>{
    const qa=(s,r=document)=>[...r.querySelectorAll(s)];const txt=e=>(e.textContent||'').replace(/\\s+/g,' ').trim();
    const main=document.querySelector('main')||document.body;
    return qa('h1,h2,h3,p,li',main).map(e=>({tag:e.tagName.toLowerCase(),text:txt(e)})).filter(x=>x.text)
  })())`)
  out[slug]=JSON.parse(raw)
  console.log(slug,out[slug].length)
}
fs.writeFileSync('tools/og-data/en-legal.json',JSON.stringify(out,null,1))
ws.close()
