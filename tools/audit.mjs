import fs from 'node:fs'
const base='http://127.0.0.1:9222'
const dir='tools/audit';fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir,{recursive:true})
const routes=process.argv.slice(2).length?process.argv.slice(2):['/diensten','/diensten/merkstrategie','/over-ons','/werk','/updates','/updates/een-website-is-nooit-af','/werk/body-clinic','/contact']
const target=await (await fetch(`${base}/json/new?about:blank`,{method:'PUT'})).json()
const ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej})
let id=0;const pending=new Map();const errors=[]
ws.onmessage=(e)=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const p=pending.get(m.id);pending.delete(m.id);m.error?p.rej(new Error(JSON.stringify(m.error))):p.res(m.result)}
 if(m.method==='Runtime.consoleAPICalled'&&m.params.type==='error')errors.push(m.params.args.map(a=>a.value||a.description).join(' '))
 if(m.method==='Runtime.exceptionThrown')errors.push(m.params.exceptionDetails.text+' '+(m.params.exceptionDetails.exception?.description||''))}
const send=(method,params={})=>new Promise((res,rej)=>{const mid=++id;pending.set(mid,{res,rej});ws.send(JSON.stringify({id:mid,method,params}))})
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));const ev=async(x)=>(await send('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true})).result.value
const shot=async(n)=>{const {data}=await send('Page.captureScreenshot',{format:'jpeg',quality:82});fs.writeFileSync(`${dir}/${n}.jpg`,Buffer.from(data,'base64'))}
await send('Page.enable');await send('Runtime.enable')
await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false})
for(const route of routes){
  errors.length=0
  await send('Page.navigate',{url:'http://127.0.0.1:5173'+route});await sleep(4200)
  const name=route.replaceAll('/','_').slice(1)||'home'
  const info=JSON.parse(await ev(`JSON.stringify({path:location.pathname,h:document.body.scrollHeight,title:document.title,h1:[...document.querySelectorAll('h1')].map(e=>e.innerText),footer:!!document.querySelector('footer'),overflow:document.documentElement.scrollWidth>innerWidth,imgs:[...document.querySelectorAll('main img')].filter(i=>i.complete&&i.naturalWidth===0).length,body:document.body.innerText.slice(0,120)})`))
  console.log(route,JSON.stringify(info),'errors:',errors.slice(0,2))
  await shot(name+'-top')
  const h=info.h
  for(const [i,y] of [0.33,0.55,0.8].entries()){
    await ev(`scrollTo(0,${Math.round(h*y)})`);await sleep(700)
    await shot(`${name}-mid${i+1}`)
  }
  await ev('scrollTo(0,0)')
}
await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:2,mobile:true})
for(const route of routes){
  await send('Page.navigate',{url:'http://127.0.0.1:5173'+route});await sleep(3800)
  const info=JSON.parse(await ev(`JSON.stringify({path:location.pathname,lang:document.documentElement.lang,title:document.title,h:document.body.scrollHeight,overflow:document.documentElement.scrollWidth>innerWidth,imgs:[...document.querySelectorAll('main img')].filter(i=>i.complete&&i.naturalWidth===0).length})`))
  console.log('MOBILE',route,JSON.stringify(info))
  await shot('m'+route.replaceAll('/','_'))
}
ws.close()
