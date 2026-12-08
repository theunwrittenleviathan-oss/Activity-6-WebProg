// Danly Dela Cruz, danlydelacruz@gmail.com
// Vite config: React plugin + Tailwind CSS v4 plugin (no tailwind.config.js needed in v4)
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// react() lets Vite understand JSX and gives fast refresh while coding; tailwindcss() builds the Tailwind classes
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
