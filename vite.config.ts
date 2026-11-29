import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves this project site from /mandelo-portfolio-website/.
const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {}
const base = env.GITHUB_PAGES ? '/mandelo-portfolio-website/' : '/'

// Public assets are referenced as absolute strings in the content modules, which
// Vite does not rewrite. Prefix them so they resolve under the deployment base.
const publicAssetPaths: Plugin = {
  name: 'base-public-assets',
  apply: 'build',
  renderChunk(code) {
    if (base === '/') return null
    return {
      code: code.replace(
        /(["'])\/(images|fonts)\//g,
        (_match, quote: string, dir: string) => `${quote}${base}${dir}/`,
      ).replace(
        /(["'])\/(logo-mark\.svg|logo-wordmark\.svg|hero-pattern\.svg)/g,
        (_match, quote: string, file: string) => `${quote}${base}${file}`,
      ),
      map: null,
    }
  },
}

export default defineConfig({
  base,
  plugins: [react(), publicAssetPaths],
})
