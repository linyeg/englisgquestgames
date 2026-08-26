import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  // Usa './' para que las rutas sean relativas y funcione tanto en Netlify como en GitHub Pages
  base: './',
});