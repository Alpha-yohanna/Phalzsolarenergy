import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The site shares its backend with phalzsolarenergyltd.com. Locally, /api is forwarded there,
// so prices and quotations are real, and any form you submit reaches the real staff dashboard.
const proxy = { '/api': { target: 'https://phalzsolarenergyltd.com', changeOrigin: true } }

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  build: {
    manifest: true, // read, then removed, by scripts/prerender.mjs
    rolldownOptions: {
      // React changes far less often than the site, so returning visitors keep it cached.
      output: { codeSplitting: { groups: [{ name: 'react', test: /node_modules[\\/](react|react-dom|scheduler)[\\/]/ }] } },
    },
  },
  server: { proxy },
  preview: { proxy },
})
