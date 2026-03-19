import { defineConfig } from 'vite'

export default defineConfig({
  base: '/stronghold_protocol/',
  server: {
    host: true,
    port: 5173,
  },
})