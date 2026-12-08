// Danly Dela Cruz, danlydelacruz@gmail.com
// Settings for Vite: turns on React and Tailwind.
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
