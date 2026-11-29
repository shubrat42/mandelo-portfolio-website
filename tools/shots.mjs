import fs from 'node:fs'
const base='http://127.0.0.1:9222'
const url=process.argv[2]; const name=process.argv[3]; const fractions=process.argv.slice(4).map(Number)
const dir='tools/audit';fs.mkdirSync(dir,{recursive:true})
const target=await (await fetch(`${base}/json/new?about:blank`,{method:'PUT'})).json()
const ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej})
let id=0;const pending=new Map();ws.onmessage=(e)=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const p=pending.get(m.id);pending.delete(m.id);m.error?p.rej(new Error(JSON.stringify(m.error))):p.res(m.result)}}
const send=(method,params={})=>new Promise((res,rej)=>{const mid=++id;pending.set(mid,{res,rej});ws.send(JSON.stringify({id:mid,method,params}))})
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));const ev=async(x)=>(await send('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true})).result.value
const shot=async(n)=>{const {data}=await send('Page.captureScreenshot',{format:'jpeg',quality:82});fs.writeFileSync(`${dir}/${n}.jpg`,Buffer.from(data,'base64'))}
await send('Page.enable');await send('Runtime.enable');await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false})
await send('Page.navigate',{url});await sleep(4200)
const h=await ev('document.body.scrollHeight')
for(const f of fractions){await ev(`scrollTo(0,${Math.round(h*f)})`);await sleep(1100);await shot(`${name}-${String(f).replace('.','')}`)}
console.log('h',h)
ws.close()
