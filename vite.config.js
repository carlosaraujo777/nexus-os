import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/NEXUS/', // <-- Coloque o nome EXATO do repositório no GitHub
  plugins: [react()],
})