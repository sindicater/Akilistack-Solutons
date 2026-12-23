import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'

// Every service is a real page (/cybersecurity/ and so on), so any static host can serve them.
const pages = ['cybersecurity', 'network', 'ict-service-management', 'workflows', 'software', 'command-centre']

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [svelte()],
  server: { port: 5173 },
  build: isSsrBuild ? { outDir: '.ssr', copyPublicDir: false } : {
    manifest: true,
    assetsInlineLimit: 0, // the security policy only allows fonts that are files
    rollupOptions: {
      input: { main: 'index.html', 404: '404.html', ...Object.fromEntries(pages.map((p) => [p, `${p}/index.html`])) }
    }
  }
}))
