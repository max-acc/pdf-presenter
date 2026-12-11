import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves under /pdf-presenter/; the deployment-branch
  // workflow overrides this with a relative base (BASE_PATH=./).
  base: process.env.BASE_PATH || '/pdf-presenter/',
  build: {
    rolldownOptions: {
      output: {
        // Emit .mjs assets (the pdf.js worker) as .js: some hosts serve .mjs
        // as text/plain, which browsers refuse to load as a module worker.
        assetFileNames: (asset) => {
          const name = asset.names?.[0] ?? asset.name ?? ''
          return name.endsWith('.mjs')
            ? 'assets/[name]-[hash].js'
            : 'assets/[name]-[hash][extname]'
        },
      },
    },
  },
})
