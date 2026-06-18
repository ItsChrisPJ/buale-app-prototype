import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['images/*.jpg', 'images/*.png'],
      manifest: {
        name: 'BUALE Mobile',
        short_name: 'BUALE',
        description: 'Prototipo de aplicación móvil de BUALE',
        theme_color: '#ffffff',
        background_color: '#f7f9fc',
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
