import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: './', // GitHub Pages 하위 경로(/26-w13-portfolio/) 호환
  plugins: [react()],
})
