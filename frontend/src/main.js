import '@fortawesome/fontawesome-free/css/all.min.css'
import './app.css'

const target = document.getElementById('app')
const slug = document.documentElement.dataset.service

// Service pages and the home page load only their own code and styles.
if (slug) import('./ServicePage.svelte').then(({ default: Page }) => new Page({ target, props: { slug } }))
else import('./App.svelte').then(({ default: App }) => new App({ target }))

// Once this page has settled, fetch the other kind of page in the background so opening it is quick.
window.addEventListener('load', () => {
  setTimeout(() => (slug ? import('./App.svelte') : import('./ServicePage.svelte')), 600)
})
