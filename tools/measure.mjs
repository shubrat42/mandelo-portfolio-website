const base='http://127.0.0.1:9222'
const url=process.argv[2]
const target=await (await fetch(`${base}/json/new?about:blank`,{method:'PUT'})).json()
const ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej})
let id=0;const pending=new Map();ws.onmessage=(e)=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const p=pending.get(m.id);pending.delete(m.id);m.error?p.rej(new Error(JSON.stringify(m.error))):p.res(m.result)}}
const send=(method,params={})=>new Promise((res,rej)=>{const mid=++id;pending.set(mid,{res,rej});ws.send(JSON.stringify({id:mid,method,params}))})
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));const ev=async(x)=>(await send('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true})).result.value
await send('Page.enable');await send('Runtime.enable');await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false})
await send('Page.navigate',{url});await sleep(4400)
const h=await ev('document.body.scrollHeight');await ev(`(async()=>{for(let y=0;y<${h};y+=800){scrollTo(0,y);await new Promise(r=>setTimeout(r,40))}scrollTo(0,0)})()`);await sleep(500)
console.log(await ev(`JSON.stringify([...document.querySelectorAll('main .page-sheet > *, main > section')].map(e=>{const r=e.getBoundingClientRect();return {tag:e.tagName,cls:(e.className||'').toString().slice(0,60),top:Math.round(r.top+scrollY),h:Math.round(r.height)}}),null,2)`))
console.log('team',await ev(`JSON.stringify([...document.querySelectorAll('.about-person')].map(e=>{const r=e.getBoundingClientRect();return {t:Math.round(r.top+scrollY),h:Math.round(r.height),w:Math.round(r.width)}}).slice(0,4))`))
ws.close()
