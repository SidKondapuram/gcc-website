import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  // Vercel serves from the domain root; GitHub Pages serves from /gcc-website/
  base: process.env.VERCEL ? '/' : '/gcc-website/',
  plugins: [vue()],
  server: {
    port: 3000
  }
})

