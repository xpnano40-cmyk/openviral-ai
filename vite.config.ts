import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
export default defineConfig({ base: './', plugins: [{
  name: 'development-only-csp',
  apply: 'serve',
  transformIndexHtml: { order: 'pre', handler(html) {
    return html.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, '')
  } },
}, react(), tailwind()] })
