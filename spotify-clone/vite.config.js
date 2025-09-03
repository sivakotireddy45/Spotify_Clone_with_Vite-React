import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: process.env.Spotify_Clone_Vite || "/Spotify_Clone_with_Vite-React",
})
