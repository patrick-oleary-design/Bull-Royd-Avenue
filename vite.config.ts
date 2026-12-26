import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative addresses, so the built site works from any folder.
// 127.0.0.1 rather than localhost: it's the same computer, but Spotify only accepts it spelt this way (src/music).
export default defineConfig({ base: './', plugins: [react()], server: { host: '127.0.0.1', port: 5173 }, preview: { port: 4173 } })
