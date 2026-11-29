import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
const base='http://127.0.0.1:9222'
const dirs={collage:'public/images/about',team:'public/images/team',values:'public/images/about'}
for(const d of Object.values(dirs))fs.mkdirSync(d,{recursive:true})
const target=await (await fetch(`${base}/json/new?about:blank`,{method:'PUT'})).json()
const ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej})
let id=0;const pending=new Map();ws.onmessage=(e)=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){const p=pending.get(m.id);pending.delete(m.id);m.error?p.rej(new Error(JSON.stringify(m.error))):p.res(m.result)}}
const send=(method,params={})=>new Promise((res,rej)=>{const mid=++id;pending.set(mid,{res,rej});ws.send(JSON.stringify({id:mid,method,params}))})
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));const ev=async(x)=>(await send('Runtime.evaluate',{expression:x,returnByValue:true,awaitPromise:true})).result.value
await send('Page.enable');await send('Runtime.enable');await send('Emulation.setDeviceMetricsOverride',{width:1440,height:900,deviceScaleFactor:1,mobile:false})
await send('Page.navigate',{url:'https://www.mandelo.agency/over-ons'});await sleep(4800)
const h=await ev('document.body.scrollHeight')
await ev(`(async()=>{for(let y=0;y<${h};y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,40))}scrollTo(0,0)})()`);await sleep(600)
const raw=await ev(`JSON.stringify((()=>{
 const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)];
 const txt=e=>(e?.textContent||'').replace(/\\s+/g,' ').trim();
 const iu=i=>{const u=new URL(i.currentSrc||i.src,location.href);return u.searchParams.get('url')?decodeURIComponent(u.searchParams.get('url')):i.src};
 const valSec=qa('main section').find(s=>/Merkwaarden/.test(txt(s))&&s.querySelector('.benefit-card,.value-card'));
 const valCards=qa('.benefit-card',valSec||document).map(c=>({title:txt(q('h3',c)),text:txt(q('p',c)),img:c.querySelector('img')?iu(c.querySelector('img')):null}));
 const teamSec=qa('main section').find(s=>/Ons team/.test(txt(s))&&s.querySelectorAll('img').length>5);
 const team=qa('img',teamSec||document).filter(i=>/Portret van/.test(i.alt)).map(i=>({alt:i.alt,src:iu(i),w:Math.round(i.getBoundingClientRect().width)}));
 const teamUnique=[...new Map(team.map(t=>[t.alt,t])).values()];
 return {h:document.body.scrollHeight, valCards, teamUnique,
  imgs:qa('main img').map(i=>{const r=i.getBoundingClientRect();return {src:iu(i),alt:i.alt,top:Math.round(r.top+scrollY),w:Math.round(r.width),h:Math.round(r.height)}}).filter(x=>x.top>1000&&x.top<11000)
 }})())`)
const data=JSON.parse(raw)
console.log('team',data.teamUnique.length,'values',data.valCards.length,'imgs',data.imgs.length)
const downloaded=new Map()
async function dl(src,prefix,width,dir){if(!src)return null;const k=prefix+src;if(downloaded.has(k))return downloaded.get(k);const hash=crypto.createHash('md5').update(src).digest('hex').slice(0,10);const n=`${prefix}-${hash}.webp`;const dest=path.join(dir,n);if(!fs.existsSync(dest)){const r=await fetch(`https://www.mandelo.agency/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=90`);if(!r.ok){console.log('!',r.status,prefix);return null};fs.writeFileSync(dest,Buffer.from(await r.arrayBuffer()))}const v=`/${dir.replace('public/','')}/${n}`;downloaded.set(k,v);return v}
for(const t of data.teamUnique){t.local=await dl(t.src,'person',384,dirs.team);const m=t.alt.match(/^Portret van (.+?), Mandelo$/);t.name=m?m[1]:t.alt}
// team names/roles from known payload
const roles={'Theo van de Kamp':'Founder','Yvonne Brouwer':'Operations Manager','Carmen Rozendaal':'UX Designer','Rens Bruinekreeft':'Digital Designer','Peter Vermaas':'Developer','Dick Stijnen':'Service','Dyonne Sabel':'Product Manager','Matthijs Zoet':'Brand Designer','Marianne':'Brand Designer','David Mouw':'Digital Marketeer','Jan-Barend den Ouden':'Developer','Eugene Cilliers':'Developer','Sem':'Designer'}
for(const t of data.teamUnique)t.role=roles[t.name]||''
for(const v of data.valCards)v.local=await dl(v.img,'value',1200,dirs.values)
for(const i of data.imgs)i.local=await dl(i.src,'collage',828,dirs.collage)
fs.writeFileSync('tools/og-data/about.json',JSON.stringify(data,null,1))
console.log(JSON.stringify({team:data.teamUnique.map(t=>[t.name,t.role,t.local]),values:data.valCards.map(v=>[v.title,v.local])},null,1))
ws.close()
