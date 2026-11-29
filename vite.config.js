import { defineConfig } from 'vite'

// Two pages: the home page and /privacy/.
export default defineConfig({
  build: { rollupOptions: { input: { main: 'index.html', privacy: 'privacy/index.html' } } },
})
