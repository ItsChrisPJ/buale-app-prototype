import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/buale-app-prototype/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['images/*.jpg', 'images/*.png'],
      manifest: {
        name: 'BUALE Mobile',
        short_name: 'BUALE',
        description: 'Prototipo de aplicación móvil de BUALE',
        theme_color: '#008F39',
        background_color: '#008F39',
        display: 'standalone',
        icons: [
          {
            src: 'images/logo.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: 'images/logo.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})
