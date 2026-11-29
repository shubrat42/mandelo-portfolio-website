import fs from 'node:fs'
const base = 'http://127.0.0.1:9222'
const urls = process.argv.slice(2)
const dir = 'tools/audit'
fs.mkdirSync(dir, { recursive: true })
const target = await (await fetch(`${base}/json/new?about:blank`, { method: 'PUT' })).json()
const ws = new WebSocket(target.webSocketDebuggerUrl)
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej })
let id = 0
const pending = new Map()
const events = []
ws.onmessage = (e) => {
  const m = JSON.parse(e.data)
  if (m.method === 'Runtime.exceptionThrown') events.push('EXCEPTION ' + JSON.stringify(m.params.exceptionDetails.text))
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') events.push('CONSOLE ' + m.params.args.map((a) => a.value ?? a.description).join(' '))
  if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error') events.push('LOG ' + m.params.entry.text + ' ' + (m.params.entry.url ?? ''))
  if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.rej(new Error(JSON.stringify(m.error))) : p.res(m.result) }
}
const send = (method, params = {}) => new Promise((res, rej) => { const mid = ++id; pending.set(mid, { res, rej }); ws.send(JSON.stringify({ id: mid, method, params })) })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const ev = async (x) => (await send('Runtime.evaluate', { expression: x, returnByValue: true, awaitPromise: true })).result.value
await send('Page.enable'); await send('Runtime.enable'); await send('Log.enable')
await send('Network.enable'); await send('Network.setCacheDisabled', { cacheDisabled: true })
await send('Emulation.setDeviceMetricsOverride', { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false })

for (const url of urls) {
  events.length = 0
  await send('Page.navigate', { url })
  await sleep(5000)
  const info = await ev(`({
    title: document.title,
    route: location.pathname,
    broken: [...document.images].filter(i => i.getAttribute('src') && i.complete && i.naturalWidth === 0).map(i => i.getAttribute('src')).slice(0, 8),
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    footer: [...document.querySelectorAll('a')].filter(a => a.closest('footer')).map(a => a.getAttribute('href')).slice(0, 4),
    h1: document.querySelector('h1')?.textContent?.slice(0, 70),
        height: document.body.scrollHeight,
  })`)
  const name = 'base-' + url.replace(/^https?:\/\//, '').replace(/[^a-z0-9]+/gi, '-').replace(/-$/, '')
  const shot = await send('Page.captureScreenshot', { format: 'jpeg', quality: 82 })
  fs.writeFileSync(`${dir}/${name}.jpg`, Buffer.from(shot.data, 'base64'))
  console.log(JSON.stringify({ url, ...info, errors: events.slice(0, 5) }, null, 1))
}
ws.close()
