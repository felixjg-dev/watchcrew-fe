import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import svgr from 'vite-plugin-svgr'
import path from 'node:path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    svgr()
  ],
  resolve: {
    alias: {
      'app': path.resolve(__dirname, './src/app'),
      'services': path.resolve(__dirname, './src/services'),
      'ui': path.resolve(__dirname, './src/ui'),
      'layout': path.resolve(__dirname, './src/layout'),
      'icons': path.resolve(__dirname, './src/assets/icons'),
    },
  },
})
