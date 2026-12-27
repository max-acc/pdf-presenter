import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves under /pdf-presenter/; the deployment-branch
  // workflow overrides this with a relative base (BASE_PATH=./).
  base: process.env.BASE_PATH || '/pdf-presenter/',
  resolve: {
    // pdf.js's legacy build: the standard one crashes in browsers about a year old.
    // The worker in src/receiver/Viewer.tsx has to be the legacy one too.
    alias: [
      { find: /^pdfjs-dist$/, replacement: 'pdfjs-dist/legacy/build/pdf.mjs' },
      { find: /^pdfjs-dist\/web\/pdf_viewer\.mjs$/, replacement: 'pdfjs-dist/legacy/web/pdf_viewer.mjs' },
    ],
  },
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
