import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
  ],
  base: '/static/dist/',
  server: {
    port: 5173,
    host: 'localhost', // Fixed from 'ture'
    origin: 'http://localhost:5173', // This should point to the Vite server itself
    cors: true,
  },
  build: {
    manifest: true,
    outDir: '../dist', // Ensure this matches your Django STATICFILES_DIRS
    rollupOptions: {
      input: 'src/main.tsx', // Ensure this path is correct relative to vite.config.js
    },
  },
})