<script>
  import { onMount } from 'svelte'
  import { contact } from './data.js'

  // Hidden while the contact section is on screen: WhatsApp is already offered there.
  let show = false
  onMount(() => {
    const target = document.querySelector('#contact')
    let atContact = false
    const update = () => (show = window.scrollY > 500 && !atContact)
    const observer = new IntersectionObserver(([e]) => { atContact = e.isIntersecting; update() })
    observer.observe(target)
    window.addEventListener('scroll', update, { passive: true })
    return () => { observer.disconnect(); window.removeEventListener('scroll', update) }
  })
</script>

<a href={contact.whatsapp} target="_blank" rel="noreferrer" class="wa" class:show aria-label="Chat with us on WhatsApp">
  <i class="fa-brands fa-whatsapp" aria-hidden="true"></i>
</a>

<style>
  .wa { position: fixed; right: 1.25rem; bottom: 1.25rem; z-index: 40; display: grid; place-items: center; width: 3.5rem; height: 3.5rem; border-radius: 999px; background: #128c4a; color: #fff; font-size: 1.75rem; box-shadow: 0 8px 24px -6px rgba(0, 0, 0, .4); opacity: 0; visibility: hidden; transform: translateY(12px); transition: opacity .25s, transform .25s, visibility .25s, background-color .18s; }
  .wa.show { opacity: 1; visibility: visible; transform: none; }
  .wa:hover { background: #0f753e; }
</style>
