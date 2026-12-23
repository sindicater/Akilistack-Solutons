// Used only by scripts/prerender.mjs, to draw each page at build time.
import App from './App.svelte'
import NotFound from './NotFound.svelte'
import ServicePage from './ServicePage.svelte'
import { services, faqs, contact, topic } from './lib/data.js'

const stories = import.meta.glob('./stories/*.js', { eager: true, import: 'default' })

export { services, faqs, contact }
export function render(slug) {
  topic.set('')
  if (slug === '404') return NotFound.render().html
  if (slug) return ServicePage.render({ slug, story: stories[`./stories/${slug}.js`] }).html
  return App.render().html
}
