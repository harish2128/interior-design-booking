import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Ensure all routes fallback to index.html for React Router (SPA)
    historyApiFallback: true,
    port: 5173,
    open: '/',
  },
  preview: {
    // Same fallback for npm run preview
    historyApiFallback: true,
  },
})
