import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'   // ← เพิ่ม

export default defineConfig({
  plugins: [react(), tailwindcss()],          // ← เพิ่ม tailwindcss()
})