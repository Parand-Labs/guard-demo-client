import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    // Vite 6's Host-header allowlist rejects requests unless the Host matches localhost or an
    // entry here — needed because this dev server is reverse-proxied publicly via Tailscale
    // Funnel under its own hostname, not accessed as localhost.
    allowedHosts: ['lakera-guard-demo.tail05b017.ts.net'],
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true
      }
    }
  }
})

