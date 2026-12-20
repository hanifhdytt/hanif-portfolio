import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' + HashRouter = aman di GitHub Pages (tanpa 404 saat refresh)
export default defineConfig({ plugins: [react()], base: './' })
