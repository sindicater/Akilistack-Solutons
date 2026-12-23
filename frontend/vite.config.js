import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

// Every service is a real page (/cybersecurity/ and so on), so any static host can serve them.
const pages = ['cybersecurity', 'network', 'ict-service-management', 'workflows', 'software', 'command-centre']

export default defineConfig({
  plugins: [svelte()],
  server: { port: 5173 },
  build: {
    rollupOptions: {
      input: { main: 'index.html', ...Object.fromEntries(pages.map((p) => [p, `${p}/index.html`])) }
    }
  }
})
