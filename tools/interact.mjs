import fs from 'node:fs'
const base='http://127.0.0.1:9222'
const target=await (await fetch(`${base}/json/new?about:blank`,{method:'PUT'})).json()
const ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej})
let id=0;const pending=new Map();ws.onmessage=(e)=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const p=pending.get(m.id);pending.delete(m.id);m.error?p.rej(new Error(JSON.stringify(m.error))):p.res(m.result)}}
const send=(method,params={})=>new Promise((res,rej)=>{const mid=++id;pending.set(mid,{res,rej});ws.send(JSON.stringify({id:mid,method,params}))})
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));const ev=async(x)=>(await send('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true})).result.value
const click=async(sel)=>ev(`(()=>{const e=document.querySelector(${JSON.stringify(sel)});if(!e)return 'missing';e.click();return 'clicked'})()`)
await send('Page.enable');await send('Runtime.enable');await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false})
const go=async(url)=>{await send('Page.navigate',{url:'http://127.0.0.1:5173'+url});await sleep(4200)}
const state=async(label)=>console.log(label,JSON.stringify(await ev(`({path:location.pathname,lang:document.documentElement.lang,title:document.title,h1:(document.querySelector('main h1')||{}).innerText||'',firstCard:(document.querySelector('.discipline-panel a')||{}).innerText||'',nav:document.querySelector('.nav__lang-btn.is-active')?.innerText||''})`)))

await go('/diensten/merkstrategie')
await click('.nav__collapsed .menu-btn'); await sleep(600)
await click('.nav__lang-btn:nth-child(2)'); await sleep(4600)
await state('NL->EN service')
console.error('console errors', await ev(`JSON.stringify(window.__errs||[])`))

await go('/en/services')
await click('.nav__collapsed .menu-btn'); await sleep(600)
await click('.nav__lang-btn:nth-child(1)'); await sleep(4600)
await state('EN->NL services')

await go('/')
await click('.nav__collapsed .menu-btn'); await sleep(600)
await click('.nav__lang-btn:nth-child(2)'); await sleep(4600)
await state('home EN')
const menuHref=await ev(`(()=>{const a=document.querySelector('.nav__main-link');return a?{href:a.getAttribute('href'),label:a.innerText}:null})()`)
console.log('menu first',JSON.stringify(menuHref))
await click('.nav__main-link'); await sleep(5000)
await state('menu EN nav')

await go('/en/services')
await click('.discipline-panel a'); await sleep(5000)
await state('EN service link')

await go('/en/updates')
await click('.update-card'); await sleep(5000)
await state('EN article link')
await click('.nav__collapsed .menu-btn'); await sleep(600)
await click('.nav__lang-btn:nth-child(1)'); await sleep(4600)
await state('EN article -> NL')

await go('/en/work/body-clinic')
await click('.nav__collapsed .menu-btn'); await sleep(600)
await click('.nav__lang-btn:nth-child(1)'); await sleep(4600)
await state('EN case -> NL')

await go('/en/general-conditions')
await click('.nav__collapsed .menu-btn'); await sleep(600)
await click('.nav__lang-btn:nth-child(1)'); await sleep(4600)
await state('EN legal -> NL')

await go('/diensten/merkstrategie')
const faqBefore=await ev(`document.querySelectorAll('.sd-faq__item[open]').length`)
await ev(`document.querySelectorAll('.sd-faq__item summary')[1].click()`); await sleep(300)
const faqAfter=await ev(`document.querySelectorAll('.sd-faq__item[open]').length`)
console.log('faq open',faqBefore,'->',faqAfter)
ws.close()
