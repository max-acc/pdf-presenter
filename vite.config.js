import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves under /pdf-presenter/; the deployment-branch
  // workflow overrides this with a relative base (BASE_PATH=./).
  base: process.env.BASE_PATH || '/pdf-presenter/',
})
