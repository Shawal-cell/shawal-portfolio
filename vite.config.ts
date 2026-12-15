import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Served from https://shawal-cell.github.io/shawal-portfolio/
export default defineConfig({
  base: '/shawal-portfolio/',
  plugins: [react(), tailwindcss()],
})
