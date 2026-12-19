import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

export default defineConfig({
  root: path.resolve(__dirname),
  publicDir: path.resolve(__dirname, '../../public'),
  plugins: [react(), tailwindcss()],
  server: {
    port: 5174,
    host: true,
  },
  build: {
    outDir: path.resolve(__dirname, '../../dist-admin'),
    emptyOutDir: true,
  },
})
