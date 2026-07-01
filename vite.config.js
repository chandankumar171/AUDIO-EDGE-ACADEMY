import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // If deploying to GitHub Pages under a repo subfolder e.g.
  // https://yourname.github.io/audio-edge-academy/
  // change base to: '/audio-edge-academy/'
  // For Netlify/Vercel root deployments leave it as '/' (the default)
  base: '/',
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          motion: ['framer-motion'],
          icons: ['lucide-react'],
        },
      },
    },
  },
})
