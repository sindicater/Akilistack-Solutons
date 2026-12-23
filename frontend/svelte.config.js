import { vitePreprocess } from '@sveltejs/vite-plugin-svelte'

export default {
  preprocess: vitePreprocess(),
  // Pages are drawn at build time (scripts/prerender.mjs) and picked up by the browser code.
  compilerOptions: { hydratable: true }
}
