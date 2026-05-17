import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANT: change 'dna-platform' to your actual repo name if different
export default defineConfig({
  plugins: [react()],
  base: '/dna-platform/',
})
