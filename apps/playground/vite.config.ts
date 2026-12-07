import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

function preloadFontsPlugin(): Plugin {
  return {
    name: 'preload-fonts',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        if (!ctx.bundle) return []
        return Object.keys(ctx.bundle)
          .filter((file) => /\.(woff2?|ttf)$/.test(file))
          .map((file) => ({
            tag: 'link',
            attrs: {
              rel: 'preload',
              as: 'font',
              type: file.endsWith('.woff2') ? 'font/woff2' : 'font/woff',
              href: `/${file}`,
              crossorigin: '',
            },
            injectTo: 'head-prepend' as const,
          }))
      },
    },
  }
}

export default defineConfig({
  plugins: [react(), preloadFontsPlugin()],
})
