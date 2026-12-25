import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative addresses, so the built site works from any folder.
export default defineConfig({ base: './', plugins: [react()] })
