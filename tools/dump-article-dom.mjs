const base='http://127.0.0.1:9222'
const url=process.argv[2]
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
await send('Page.navigate',{url});await sleep(4500)
console.log(await ev(`(()=>{const m=document.querySelector('main'); const all=[...m.querySelectorAll('*')]; const cand=all.filter(e=>[...e.classList].some(c=>/article|rich|content|prose/i.test(c))).map(e=>e.tagName+'.'+e.className); return JSON.stringify(cand.slice(0,30),null,1)})()`))
console.log('HTML', (await ev(`document.querySelector('main').innerHTML`)).slice(0,3000))
ws.close()
