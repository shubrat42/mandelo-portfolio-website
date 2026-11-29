import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
const imgDir = 'public/images/services'
fs.mkdirSync(imgDir, { recursive: true })
const file = 'tools/og-data/services.json'
const all = JSON.parse(fs.readFileSync(file, 'utf8'))
const downloaded = new Map()
async function download(src, prefix, width) {
  if (!src) return null
  if (downloaded.has(src + width)) return downloaded.get(src + width)
  const hash = crypto.createHash('md5').update(src).digest('hex').slice(0, 10)
  const name = `${prefix}-${hash}.webp`
  const dest = path.join(imgDir, name)
  if (!fs.existsSync(dest)) {
    const next = `https://www.mandelo.agency/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=90`
    const res = await fetch(next)
    if (!res.ok) { console.log('!', res.status, prefix, src.slice(-40)); return null }
    fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()))
  }
  const val = `/images/services/${name}`
  downloaded.set(src + width, val)
  return val
}
for (const page of all) {
  page.heroLocal = await download(page.heroImg, 'hero', 1920)
  page.portraitLocal = await download(page.portrait, 'portrait', 96)
  for (const step of page.steps) step.imageLocal = await download(step.image, 'step', 750)
  console.log(page.slug, page.heroLocal, page.portraitLocal, page.steps.map(s => s.imageLocal))
}
fs.writeFileSync(file, JSON.stringify(all, null, 1))
console.log('images', fs.readdirSync(imgDir).length)
