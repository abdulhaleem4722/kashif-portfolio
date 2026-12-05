import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { writeSeoFiles } from './scripts/seo-files.mjs'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Build ke waqt har page ka asli HTML banta hai (Google ko poora content milta hai)
  ssgOptions: {
    entry: 'src/main.jsx',
    dirStyle: 'nested',
    beastiesOptions: false,
    onFinished(dir) {
      writeSeoFiles(dir || 'dist')
    },
  },
})
