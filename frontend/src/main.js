import './icons/icons.css'
import './app.css'

const target = document.getElementById('app')
const slug = document.documentElement.dataset.service
const stories = import.meta.glob('./stories/*.js', { import: 'default' })

// Each page loads only its own code and styles. In the built site the markup is already
// there (scripts/prerender.mjs), so this brings it to life instead of drawing it again.
async function start() {
  if (slug === '404') {
    const { default: Page } = await import('./NotFound.svelte')
    return new Page({ target, hydrate: true })
  }
  if (slug) {
    const [{ default: Page }, story] = await Promise.all([import('./ServicePage.svelte'), stories[`./stories/${slug}.js`]()])
    return new Page({ target, hydrate: true, props: { slug, story } })
  }
  const { default: App } = await import('./App.svelte')
  return new App({ target, hydrate: true })
}
start()
