import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/nexus-os/', // <-- Coloque o nome EXATO do repositório no GitHub
  plugins: [react()],
})