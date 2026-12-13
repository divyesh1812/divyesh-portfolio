import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base ensures compatibility across localhost and GitHub Pages subpaths
export default defineConfig({
  base: './',
  plugins: [react()],
})
