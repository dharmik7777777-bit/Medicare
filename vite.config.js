import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate', // new versions install silently in the background
      injectRegister: false,      // we register manually in src/main.jsx (skipped inside the Android app)
      manifest: false,            // we ship our own file: public/manifest.webmanifest
      includeAssets: ['favicon.svg', 'apple-touch-icon.png', 'icons/*.png'],
      workbox: {
        // cache every built file so the app opens with no network
        globPatterns: ['**/*.{js,css,html,svg,png,ico,webmanifest}'],
        // any page URL (/home, /doctors ...) falls back to the cached app shell
        navigateFallback: '/index.html',
        cleanupOutdatedCaches: true,
      },
    }),
  ],
})
