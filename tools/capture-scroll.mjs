import fs from 'node:fs'
const base='http://127.0.0.1:9222'
const url=process.argv[2]; const name=process.argv[3]||'shot'; const step=Number(process.argv[4]||800)
const dir='tools/og-data/shots';fs.mkdirSync(dir,{recursive:true})
const target=await (await fetch(`${base}/json/new?about:blank`,{method:'PUT'})).json()
const ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej})
let id=0;const pending=new Map();ws.onmessage=(e)=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const p=pending.get(m.id);pending.delete(m.id);m.error?p.rej(new Error(JSON.stringify(m.error))):p.res(m.result)}}
const send=(method,params={})=>new Promise((res,rej)=>{const mid=++id;pending.set(mid,{res,rej});ws.send(JSON.stringify({id:mid,method,params}))})
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));const ev=async(x)=>(await send('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true})).result.value
const shot=async(n)=>{const {data}=await send('Page.captureScreenshot',{format:'jpeg',quality:78});fs.writeFileSync(`${dir}/${n}.jpg`,Buffer.from(data,'base64'))}
await send('Page.enable');await send('Runtime.enable');await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false})
await send('Page.navigate',{url});await sleep(4800)
const h=await ev('document.body.scrollHeight');console.log('height',h)
let i=0
for(let y=0;y<h;y+=step){await ev(`scrollTo(0,${y})`);await sleep(650);await shot(`${name}-${String(i).padStart(2,'0')}`);i++}
console.log('shots',i)
ws.close()
